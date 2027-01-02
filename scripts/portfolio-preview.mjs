import { appendFileSync } from 'node:fs';
import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const hostPattern = /^[0-9a-f]{8}\.portfolio-client-6vk\.pages\.dev$/;
const accessHost='lukeweller.cloudflareaccess.com';
const productionOrigin='https://lukeweller.uk';
const previewOnlySlugs=['example-order-status','example-booking-journey','example-ai-assisted-modernisation'];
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

export function verifyRoute(route, html, expected = expectedHeadings[route]) {
  const headings = [...html.matchAll(/<h[12](?:\s[^>]*)?>([\s\S]*?)<\/h[12]>/gi)]
    .map(match => match[1].replace(/<[^>]+>/g, '').trim());
  if (!expected || !headings.includes(expected)) {
    throw new Error('Missing rendered heading on ' + route + ': ' + expected);
  }
  if (route === '/' && !/href=["']\/experience["']/i.test(html)) {
    throw new Error('Home is missing the Experience archive link');
  }
}

function assetPath(value) {
  if (typeof value !== 'string' ||
      !/^\/?static\/(js|css)\/[\w.-]+\.[a-f0-9]{8,}(?:\.chunk)?\.\1$/.test(value)) {
    throw Error('Expected a relative, content-hashed JS or CSS asset');
  }
  return '/' + value.replace(/^\//, '');
}

export function deploymentAssets(manifest) {
  if (!manifest || !manifest.files || typeof manifest.files !== 'object' ||
      Array.isArray(manifest.files) || !Array.isArray(manifest.entrypoints) ||
      Object.values(manifest.files).some(value => typeof value !== 'string')) {
    throw Error('Invalid production asset manifest');
  }
  const files = [...new Set(Object.values(manifest.files)
    .filter(path => /\.(js|css)(?:$|[?#])/.test(path)).map(assetPath))].sort();
  const entrypoints = [...new Set(manifest.entrypoints.map(assetPath))].sort();
  if (!entrypoints.some(path => path.endsWith('.js')) ||
      !entrypoints.some(path => path.endsWith('.css')) ||
      entrypoints.some(path => !files.includes(path))) {
    throw Error('Production manifest must identify JS and CSS entrypoints');
  }
  return {files, entrypoints};
}

export async function readPublicManifest(origin, fetcher=fetch) {
  const canonical = origin === productionOrigin ? productionOrigin : previewOrigin(origin);
  const url = canonical + '/asset-manifest.json';
  const response = await fetcher(url,{redirect:'manual',cache:'no-store',signal:AbortSignal.timeout(15_000)});
  if (response.status !== 200 || response.url !== url || response.redirected ||
      !/^application\/json(?:\s*;|$)/i.test(response.headers.get('content-type')??'')) {
    await response.body?.cancel();
    throw Error('Cannot verify an ungated public manifest at ' + canonical + ' (HTTP ' + response.status + '); redirects and non-JSON responses are not accepted.');
  }
  return deploymentAssets(await response.json());
}

export async function waitForProductionAssets(immutable, fetcher=fetch, pause=delay) {
  const expected=await readPublicManifest(previewOrigin(immutable),fetcher);
  for(let attempt=0;attempt<4;attempt++) {
    const observed=await readPublicManifest(productionOrigin,fetcher);
    if(JSON.stringify(expected)===JSON.stringify(observed))return expected;
    if(attempt<3)await pause(8_000);
  }
  throw Error('Live production assets do not match the exact Cloudflare deployment.');
}

export function verifyProductionContent(html) {
  if(/href=["'](?:https:\/\/lukeweller\.uk)?\/work\/example-[^"']*["']/i.test(html) ||
      />\s*Fictional example\s*</i.test(html)) {
    throw Error('An illustrative project is exposed on the production site');
  }
}

export function verifyLoadedEntrypoints(manifest, linked, loaded) {
  if(manifest.entrypoints.some(path => !linked.includes(path) || !loaded.includes(path)) ||
      linked.some(path => !manifest.files.includes(path))) {
    throw Error('Rendered production page did not load the expected deployment JS and CSS');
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
  await checkRenderedRoutes(origin,accessHeaders);
}

async function checkRenderedProduction() {
  const immutable=previewOrigin(process.env.PREVIEW_URL??'');
  const assets=await waitForProductionAssets(immutable);
  await checkRenderedRoutes(productionOrigin,{},assets,immutable);
}

async function checkRenderedRoutes(origin,accessHeaders,productionAssets,immutable) {
  // Keep preview credentials restricted to their exact origin.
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
    const loaded=new Set();
    if(productionAssets)page.on('response',response=>{
      const url=new URL(response.url());
      if(url.origin===origin&&response.status()===200)loaded.add(url.pathname);
    });
    async function read(route,expected=expectedHeadings[route]) {
      loaded.clear();
      const response=await page.goto(origin+route,{waitUntil:productionAssets?'load':'domcontentloaded',timeout:30_000});
      if(!response?.ok()||new URL(page.url()).origin!==origin||
          (productionAssets&&page.url()!==origin+route))throw Error('Deployment did not render '+route);
      await page.getByRole('heading',{level:1,name:expected,exact:true}).waitFor({state:'visible',timeout:10_000});
      const html=await page.content();
      if(expectedHeadings[route]||expected==='Case study not found')verifyRoute(route,html,expected);
      if(productionAssets) {
        verifyProductionContent(html);
        const linked=await page.locator('script[src],link[rel="stylesheet"][href]').evaluateAll(elements=>
          elements.map(element=>new URL(element.getAttribute('src')??element.getAttribute('href'),document.baseURI))
            .filter(url=>url.origin===location.origin)
            .map(url=>url.pathname+url.search+url.hash));
        verifyLoadedEntrypoints(productionAssets,linked,[...loaded]);
      }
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
    if(productionAssets) {
      await read('/work');
      const firstProject=page.locator('main a[href^="/work/"]').first();
      if(await firstProject.count()) {
        const route=await firstProject.getAttribute('href');
        const title=(await firstProject.textContent())?.trim();
        if(!/^\/work\/[a-z0-9-]+$/.test(route??'')||!title)throw Error('Unexpected production project link');
        await read(route,title);
      }
      for(const slug of previewOnlySlugs)await read('/work/'+slug,'Case study not found');
      if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,
        'Verified production: '+origin+'\n\nExact Cloudflare deployment: '+immutable+'\n\nCommit: '+process.env.HEAD_SHA+'\n\nMatching deployment assets, rendered routes and preview-only route exclusion verified.\n');
    }else{
      if(/href=["']#work["']/i.test(home)||/href=["']\/work["']/i.test(home))await read('/work');
      if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,'Verified preview: '+origin+'\n\nCommit: '+process.env.HEAD_SHA+'\n');
    }
  }finally {await browser.close();}
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv[2] === 'resolve') await resolvePreview();
    else if (process.argv[2] === 'render') await checkRenderedPreview();
    else if (process.argv[2] === 'render-production') await checkRenderedProduction();
    else throw new Error('Expected resolve, render or render-production');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
