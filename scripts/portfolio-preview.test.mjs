import test from 'node:test';
import assert from 'node:assert/strict';
import { cloudflarePreview, previewOrigin, verifyRoute } from './portfolio-preview.mjs';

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
  verifyRoute('/experience', '<h1 class="title">Experience Archive</h1>');
  verifyRoute('/work', '<h1>Selected Work</h1>');
  assert.throws(() => verifyRoute('/', '<div id="root"></div>'), /Missing rendered heading/);
  assert.throws(() => verifyRoute('/', '<h1>Luke Weller</h1>'), /missing the Experience archive link/);
  assert.throws(() => verifyRoute('/experience', '<h1>Luke Weller</h1>'), /Experience Archive/);
});

import "./design-system.test.mjs";
