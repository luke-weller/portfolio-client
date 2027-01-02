import test from 'node:test';
import assert from 'node:assert/strict';
import { cloudflarePreview, previewOrigin, verifyRoute, isPortfolioAccessRedirect, deploymentAssets, readPublicManifest, waitForProductionAssets, verifyProductionContent, verifyLoadedEntrypoints } from './portfolio-preview.mjs';

const sha = 'a'.repeat(40);
const preview = 'https://c76c95ff.portfolio-client-6vk.pages.dev';
const check = {
  id: 12, head_sha: sha, name: 'Cloudflare Pages',
  app: { slug: 'cloudflare-workers-and-pages' },
  status: 'completed', conclusion: 'success',
  output: { summary: "<a href='" + preview + "'>Preview</a><a href='https://develop.portfolio-client-6vk.pages.dev'>Branch</a>" }
};

test('pins the URL to the expected check, project and commit', () => {
  assert.equal(cloudflarePreview([check], sha), preview);
  assert.equal(cloudflarePreview([{ ...check, head_sha: 'b'.repeat(40) }], sha), null);
  assert.equal(cloudflarePreview([{ ...check, app: { slug: 'github-actions' } }], sha), null);
  for (const invalid of [preview + '.example.com', preview + '/work', preview + '?q=1', preview.replace('https://', 'https://user@'), 'https://develop.portfolio-client-6vk.pages.dev']) {
    assert.throws(() => previewOrigin(invalid), /immutable/);
  }
});

test('distinguishes pending, failed and missing preview metadata', () => {
  assert.equal(cloudflarePreview([{ ...check, status: 'in_progress', id: 13 }, check], sha), null);
  assert.throws(() => cloudflarePreview([{ ...check, conclusion: 'failure' }], sha), /did not succeed/);
  assert.throws(() => cloudflarePreview([{ ...check, output: { summary: '' } }], sha), /exactly one/);
});

test('requires rendered content rather than SPA shell or a fallback route', () => {
  verifyRoute('/', '<h1>Luke Weller</h1><a href="/experience">Experience</a>');
  verifyRoute('/experience', '<h1 class="title">Experience</h1>');
  verifyRoute('/experience/earlier-career', '<h1>Earlier Career</h1>');
  verifyRoute('/experience/relocation', '<h1>Moving from England to America</h1>');
  verifyRoute('/work', '<h1>My projects</h1>');
  verifyRoute('/design-system/molecules', '<h1>Molecules</h1>');
  verifyRoute('/about', '<h1>About me</h1>');
  assert.throws(() => verifyRoute('/', '<div id="root"></div>'), /Missing rendered heading/);
  assert.throws(() => verifyRoute('/', '<h1>Luke Weller</h1>'), /missing the Experience archive link/);
  assert.throws(() => verifyRoute('/experience', '<h1>Luke Weller</h1>'), /Experience/);
});

import "./design-system.test.mjs";


test('recognizes only the configured Access login host; never forward credentials to an arbitrary redirect',()=>{
  assert.equal(isPortfolioAccessRedirect(302,'https://lukeweller.cloudflareaccess.com/cdn-cgi/access/login'),true);
  for(const url of ['https://lukeweller.cloudflareaccess.com.example.com/','http://lukeweller.cloudflareaccess.com/','https://other.cloudflareaccess.com/','https://example.org/','/login','https://user@lukeweller.cloudflareaccess.com/']){
    assert.equal(isPortfolioAccessRedirect(302,url),false);
  }
  assert.equal(isPortfolioAccessRedirect(200,'https://lukeweller.cloudflareaccess.com/'),false);
});


const production='https://lukeweller.uk';
const manifest={
  files: {'main.js':'/static/js/main.abcdef12.js','main.css':'/static/css/main.abcdef13.css','index.html':'/index.html'},
  entrypoints: ['static/css/main.abcdef13.css','static/js/main.abcdef12.js']
};
const staleManifest={
  files: {...manifest.files,'main.js':'/static/js/main.abcdef14.js'},
  entrypoints: ['static/js/main.abcdef14.js','static/css/main.abcdef13.css']
};
const jsonResponse=(url,body=manifest,options={})=>{
  const response=new Response(JSON.stringify(body),{status:200,headers:{'content-type':'application/json'},...options});
  Object.defineProperty(response,'url',{value:url});
  return response;
};

test('normalises only matching content-hashed JS and CSS manifest paths',()=>{
  const assets=deploymentAssets(manifest);
  assert.deepEqual(assets,{files:['/static/css/main.abcdef13.css','/static/js/main.abcdef12.js'],entrypoints:['/static/css/main.abcdef13.css','/static/js/main.abcdef12.js']});
  assert.deepEqual(deploymentAssets({...manifest,entrypoints:[...manifest.entrypoints].reverse()}),assets);
  for(const bad of [
    null,{files:{},entrypoints:[]},
    {...manifest,entrypoints:['static/js/main.abcdef12.js']},
    {...manifest,entrypoints:['static/js/main.abcdef14.js','static/css/main.abcdef13.css']},
    {...manifest,entrypoints:['https://example.com/static/js/main.abcdef12.js','static/css/main.abcdef13.css']},
    {...manifest,entrypoints:['../static/js/main.abcdef12.js','static/css/main.abcdef13.css']},
    {...manifest,files:{...manifest.files,'extra.js':'/static/js/no-hash.js'}},
    {...manifest,files:{...manifest.files,'extra.js':'//external.example/main.abcdef12.js'}}
  ])assert.throws(()=>deploymentAssets(bad),/manifest|content-hashed/i);
});

test('public manifest reads reject auth, redirects, external URLs and HTML fallbacks without credentials',async()=>{
  const url=preview+'/asset-manifest.json';
  assert.deepEqual(await readPublicManifest(preview,async(actual,options)=>{
    assert.equal(actual,url);
    assert.equal(options.redirect,'manual');
    assert.equal(options.cache,'no-store');
    assert.equal(options.headers,undefined);
    return jsonResponse(actual);
  }),deploymentAssets(manifest));
  for(const response of [
    jsonResponse(url,manifest,{status:302,headers:{location:'https://lukeweller.cloudflareaccess.com/cdn-cgi/access/login'}}),
    jsonResponse(url,manifest,{status:403}),
    jsonResponse(url,manifest,{headers:{'content-type':'text/html'}}),
    jsonResponse('https://unrelated.example/asset-manifest.json')
  ])await assert.rejects(readPublicManifest(preview,async()=>response),/ungated public manifest/);
  await assert.rejects(readPublicManifest('https://unrelated.example',async()=>assert.fail('Unexpected fetch')),/immutable/);
});

test('production asset verification allows bounded propagation but not a stale deployment',async()=>{
  let calls=[],pauses=0;
  const result=await waitForProductionAssets(preview,async url=>{
    calls.push(url);
    return jsonResponse(url,calls.length===2?staleManifest:manifest);
  },async ms=>{assert.equal(ms,8_000);pauses++;});
  assert.deepEqual(calls,[preview+'/asset-manifest.json',production+'/asset-manifest.json',production+'/asset-manifest.json']);
  assert.equal(pauses,1);
  assert.deepEqual(result,deploymentAssets(manifest));
  calls=[];pauses=0;
  await assert.rejects(waitForProductionAssets(preview,async url=>{
    calls.push(url);
    return jsonResponse(url,calls.length===1?manifest:staleManifest);
  },async()=>{pauses++;}),/do not match/);
  assert.equal(calls.length,5);
  assert.equal(pauses,3);
});

test('rendered production must load both expected entrypoints and exclude illustrative content',()=>{
  const assets=deploymentAssets(manifest);
  verifyLoadedEntrypoints(assets,assets.entrypoints,assets.entrypoints);
  assert.throws(()=>verifyLoadedEntrypoints(assets,assets.entrypoints,[assets.entrypoints[0]]),/expected deployment/);
  assert.throws(()=>verifyLoadedEntrypoints(assets,[...assets.entrypoints,'/unexpected.js'],assets.entrypoints),/expected deployment/);
  assert.throws(()=>verifyLoadedEntrypoints(assets,[assets.entrypoints[0]],assets.entrypoints),/expected deployment/);
  verifyProductionContent('<h1>My projects</h1><a href="/work/real-study">Approved study</a>');
  verifyRoute('/work/example-order-status','<h1>Case study not found</h1>','Case study not found');
  assert.throws(()=>verifyProductionContent('<a href="/work/example-order-status">Preview</a>'),/illustrative/);
  assert.throws(()=>verifyProductionContent('<p>Fictional example</p>'),/illustrative/);
});
