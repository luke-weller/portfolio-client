import { appendFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const hostPattern = /^[0-9a-f]{8}\.portfolio-client-6vk\.pages\.dev$/;
const accessHost='lukeweller.cloudflareaccess.com';
const expectedHeadings={ '/': 'Luke Weller', '/about': 'About me', '/experience': 'Experience', '/experience/earlier-career': 'Earlier Career', '/experience/relocation': 'Moving from England to America', '/work': 'My projects', '/experience/levrx-full-stack-engineer': 'Full Stack Engineer', '/design-system': 'Design library', '/design-system/molecules': 'Molecules' };
export function previewOrigin(value) {
  const url = new URL(value);
  if (url.protocol !== 'https:' || !hostPattern.test(url.hostname) ||
      url.host !== url.hostname || url.username || url.password ||
      url.pathname !== '/' || url.search || url.hash) {
    throw new Error('Not an immutable portfolio preview URL');
  }
  return url.origin;
}

export function cloudflarePreview(checks, sha) {
  const matches = checks.filter(check =>
    check.head_sha === sha && check.name === 'Cloudflare Pages' &&
    check.app?.slug === 'cloudflare-workers-and-pages');
  const check = matches.sort((a, b) => Number(b.id) - Number(a.id))[0];
  if (!check || check.status !== 'completed') return null;
  if (check.conclusion !== 'success') throw new Error('Cloudflare deployment did not succeed');
  const found = new Set();
  for (const match of (check.output?.summary ?? '').matchAll(/href=['"](https:[^'"\s]+)['"]/gi)) {
    try { found.add(previewOrigin(match[1])); } catch { /* Ignore other links. */ }
  }
  if (found.size !== 1) throw new Error('Cloudflare did not report exactly one immutable portfolio preview');
  return [...found][0];
}

export function verifyRoute(route, html) {
  const headings = [...html.matchAll(/<h[12](?:\s[^>]*)?>([\s\S]*?)<\/h[12]>/gi)]
    .map(match => match[1].replace(/<[^>]+>/g, '').trim());
  const expected = expectedHeadings[route];
  if (!expected || !headings.includes(expected)) {
    throw new Error('Missing rendered heading on ' + route + ': ' + expected);
  }
  if (route === '/' && !/href=["']\/experience["']/i.test(html)) {
    throw new Error('Home is missing the Experience archive link');
  }
}

async function resolvePreview() {
  const { HEAD_SHA, GITHUB_REPOSITORY, GH_TOKEN, GITHUB_OUTPUT } = process.env;
  if (!/^[0-9a-f]{40}$/.test(HEAD_SHA ?? '') || GITHUB_REPOSITORY !== 'luke-weller/portfolio-client') {
    throw new Error('Expected an exact portfolio commit SHA');
  }
  if (!GH_TOKEN || !GITHUB_OUTPUT) throw new Error('GitHub check-read credentials are unavailable');
  const api = 'https://api.github.com/repos/' + GITHUB_REPOSITORY + '/commits/' + HEAD_SHA + '/check-runs?filter=latest&per_page=100';
  const deadline = Date.now() + 240_000;
  do {
    const response = await fetch(api, {
      headers: { Authorization: 'Bearer ' + GH_TOKEN, Accept: 'application/vnd.github+json' },
      redirect: 'error', signal: AbortSignal.timeout(10_000)
    });
    if (!response.ok) throw new Error('Could not read GitHub checks: HTTP ' + response.status);
    const result = await response.json();
    const url = cloudflarePreview(result.check_runs, HEAD_SHA);
    if (url) {
      appendFileSync(GITHUB_OUTPUT, 'url=' + url + '\n');
      console.log('Cloudflare preview for ' + HEAD_SHA + ': ' + url);
      return;
    }
    await delay(8_000);
  } while (Date.now() < deadline);
  throw new Error('No completed Cloudflare preview for ' + HEAD_SHA + ' within four minutes');
}

export function isPortfolioAccessRedirect(status,location) {
  if(![301,302,303,307,308].includes(status)||!location)return false;
  try {const url=new URL(location);return url.protocol==='https:'&&url.hostname===accessHost&&!url.username&&!url.password&&url.port==='';}
  catch{return false;}
}

async function checkRenderedPreview() {
  const origin=previewOrigin(process.env.PREVIEW_URL??'');
  const clientId=process.env.PORTFOLIO_ACCESS_CLIENT_ID;
  const clientSecret=process.env.PORTFOLIO_ACCESS_CLIENT_SECRET;
  const requireAuth=process.env.PORTFOLIO_PREVIEW_AUTH_REQUIRED==='true';
  const probe=await fetch(origin,{redirect:'manual',signal:AbortSignal.timeout(10_000)});
  const gated=isPortfolioAccessRedirect(probe.status,probe.headers.get('location'));
  await probe.body?.cancel();
  let accessHeaders={};
  if(gated) {
    if(!clientId||!clientSecret)throw Error('Private preview requires the configured CI Access service credential.');
    accessHeaders={'CF-Access-Client-Id':clientId,'CF-Access-Client-Secret':clientSecret};
    const authorized=await fetch(origin,{headers:accessHeaders,redirect:'manual',signal:AbortSignal.timeout(10_000)});
    const ok=authorized.ok;
    await authorized.body?.cancel();
    if(!ok)throw Error('Preview authentication failed. Check the scoped Access service credential and policy.');
  }else if(requireAuth)throw Error('Preview must require Access authentication; refusing to accept a public deployment.');
  else if(!probe.ok)throw Error('Preview returned HTTP '+probe.status+'; refusing cross-origin redirects.');
  // Browser binaries are release-matched in the official CI image. No token is
  // put in a URL, browser storage, logs or arbitrary outbound requests.
  const {chromium}=await import('playwright-core');
  const browser=await chromium.launch();
  try {
    const context=await browser.newContext({reducedMotion:'reduce'});
    await context.route('**/*',async route=>{
      const request=route.request();
      if(new URL(request.url()).origin!==origin)return route.abort();
      await route.continue({headers:{...request.headers(),...accessHeaders}});
    });
    const page=await context.newPage();
    async function read(route) {
      const response=await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:30_000});
      if(!response?.ok()||new URL(page.url()).origin!==origin)throw Error('Preview did not render '+route);
      await page.getByRole('heading',{level:1,name:expectedHeadings[route],exact:true}).waitFor({state:'visible',timeout:10_000});
      const html=await page.content();
      verifyRoute(route,html);
      console.log('Rendered '+route);
      return html;
    }
    const home=await read('/');
    await read('/experience');
    await read('/about');
    await read('/experience/levrx-full-stack-engineer');
    await read('/experience/earlier-career');
    await read('/experience/relocation');
    await read('/design-system');
    await read('/design-system/molecules');
    if(/href=["']#work["']/i.test(home)||/href=["']\/work["']/i.test(home))await read('/work');
    if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,'Verified preview: '+origin+'\n\nCommit: '+process.env.HEAD_SHA+'\n');
  }finally {await browser.close();}
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv[2] === 'resolve') await resolvePreview();
    else if (process.argv[2] === 'render') await checkRenderedPreview();
    else throw new Error('Expected resolve or render');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
