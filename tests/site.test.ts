import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { escapeHtml } from '../seo/render';
import { GUIDE_EXAMPLES } from '../src/content/examples';
import en from '../src/i18n/locales/en.json';
import fr from '../src/i18n/locales/fr.json';

const SITE = '.test-build/site';
const read = (path: string): string => readFileSync(`${SITE}/${path}`, 'utf8');
const attribute = (html: string, pattern: RegExp): string | undefined => html.match(pattern)?.[1];
const canonical = (html: string) => attribute(html, /<link rel="canonical" href="([^"]+)"/);
const language = (html: string) => attribute(html, /<html lang="([^"]+)"/);
const title = (html: string) => attribute(html, /<title>([^<]+)<\/title>/);
const alternates = (html: string): string[] =>
  [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map(
    ([, lang, href]) => `${lang} ${href}`
  );

test('both home pages are complete and reference each other', () => {
  const homes = [
    { html: read('index.html'), lang: 'fr', url: 'https://loveresume.fr/', title: fr.meta.title },
    { html: read('en/index.html'), lang: 'en', url: 'https://loveresume.fr/en/', title: en.meta.title }
  ];
  for (const home of homes) {
    assert.equal(language(home.html), home.lang);
    assert.equal(canonical(home.html), home.url);
    assert.equal(title(home.html), home.title);
    assert.deepEqual(alternates(home.html), [
      'fr https://loveresume.fr/',
      'en https://loveresume.fr/en/',
      'x-default https://loveresume.fr/'
    ]);
    assert.match(home.html, /<script type="module"[^>]* src="\/assets\//);
  }
});

const ORIGIN = 'https://loveresume.fr';
const visibleText = (html: string): string =>
  (html.match(/<body[\s\S]*<\/body>/)?.[0] ?? '').replace(/<[^>]+>/g, ' ');
const pageHtml = (path: string): string => read(`${path.slice(1)}/index.html`);

test('guides are complete, indexable pages', () => {
  const titles = new Set<string | undefined>();
  const descriptions = new Set<string | undefined>();
  const paragraphs: string[] = [];

  for (const { slug, path, language: lang, form } of GUIDE_EXAMPLES) {
    const html = pageHtml(path);
    const description = attribute(html, /<meta name="description" content="([^"]+)"/);
    assert.equal(language(html), lang);
    assert.equal(canonical(html), ORIGIN + path);
    assert.equal(html.match(/<h1[ >]/g)?.length, 1);
    assert.ok(description && description.length <= 160, `${slug}: description`);
    assert.ok(visibleText(html).trim().split(/\s+/).length >= 350, `${slug}: too short`);
    assert.ok(html.includes(`href="${lang === 'en' ? '/en/' : '/'}?example=${slug}"`), slug);
    assert.ok(html.includes(escapeHtml(form.fullName)) && html.includes(escapeHtml(form.bio)), slug);
    assert.doesNotMatch(html, /type="module"/);
    titles.add(title(html));
    descriptions.add(description);
    paragraphs.push(...[...html.matchAll(/<p>([^<]+)<\/p>/g)].map(([, text]) => text));
  }

  assert.equal(titles.size, 5);
  assert.equal(descriptions.size, 5);
  assert.equal(new Set(paragraphs).size, paragraphs.length);
});

test('only equivalent guides are declared as translations', () => {
  const pair = [`fr ${ORIGIN}/cv-petit-ami`, `en ${ORIGIN}/en/boyfriend-resume`];
  for (const { slug, path } of GUIDE_EXAMPLES) {
    const expected = ['cv-petit-ami', 'boyfriend-resume'].includes(slug) ? pair : [];
    assert.deepEqual(alternates(pageHtml(path)), expected);
  }
});

test('the sitemap lists the canonical URL of every page', () => {
  const urls = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
  assert.deepEqual(urls, [
    `${ORIGIN}/`,
    `${ORIGIN}/en/`,
    ...GUIDE_EXAMPLES.map(({ path }) => ORIGIN + path)
  ]);
});

test('public files are kept', () => {
  for (const file of ['robots.txt', 'og-image.png', 'favicon.svg', 'google4605c23d9a223d49.html']) {
    assert.ok(read(file).length > 0, file);
  }
});

test('escapeHtml neutralises markup', () => {
  assert.equal(escapeHtml(`<a title="x">&'`), '&lt;a title=&quot;x&quot;&gt;&amp;&#39;');
});

test('the IndexNow key file matches the workflow', () => {
  const keys = readdirSync(SITE).filter((file) => /^[0-9a-f]{32}\.txt$/.test(file));
  assert.equal(keys.length, 1);
  const key = keys[0].replace('.txt', '');
  assert.equal(read(keys[0]).trim(), key);
  assert.ok(readFileSync('.github/workflows/indexnow.yml', 'utf8').includes(key));
});
