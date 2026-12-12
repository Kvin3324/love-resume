import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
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
