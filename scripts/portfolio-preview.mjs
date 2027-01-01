import { appendFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { setTimeout as delay } from 'node:timers/promises';
import { pathToFileURL } from 'node:url';

const hostPattern = /^[0-9a-f]{8}\.portfolio-client-6vk\.pages\.dev$/;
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
  const expected = { '/': 'Luke Weller', '/experience': 'Experience Archive', '/work': 'Selected Work', '/experience/levrx-full-stack-engineer': 'Full Stack Engineer', '/design-system': 'Design library' }[route];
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

function checkRenderedPreview() {
  const origin = previewOrigin(process.env.PREVIEW_URL ?? '');
  const chrome = process.env.CHROME_BIN || 'google-chrome';
  function read(route) {
    const result = spawnSync(chrome, ['--headless=new', '--disable-background-networking', '--disable-dev-shm-usage', '--dump-dom', origin + route], {
      encoding: 'utf8', timeout: 30_000, maxBuffer: 4 * 1024 * 1024,
      env: { ...process.env, GH_TOKEN: '', GITHUB_TOKEN: '' }
    });
    if (result.error || result.status !== 0) {
      throw new Error('Chrome failed on ' + route + ': ' + (result.error?.code ?? result.status));
    }
    verifyRoute(route, result.stdout);
    console.log('Rendered ' + route);
    return result.stdout;
  }
  const home = read('/');
  read('/experience');
  read('/experience/levrx-full-stack-engineer');
  read('/design-system');
  if (/href=["']#work["']/i.test(home) || /href=["']\/work["']/i.test(home)) read('/work');
  if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, 'Verified preview: ' + origin + '\n\nCommit: ' + process.env.HEAD_SHA + '\n');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv[2] === 'resolve') await resolvePreview();
    else if (process.argv[2] === 'render') checkRenderedPreview();
    else throw new Error('Expected resolve or render');
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
