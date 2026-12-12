import assert from 'node:assert/strict';
import { test } from 'node:test';
import { pathForLanguage, resolveLanguage } from '../src/i18n/routing';

test('resolveLanguage: the URL wins, then the stored preference, then French', () => {
  assert.equal(resolveLanguage('/en/', 'fr'), 'en');
  assert.equal(resolveLanguage('/en', null), 'en');
  assert.equal(resolveLanguage('/', 'en'), 'en');
  assert.equal(resolveLanguage('/tiktok', 'en'), 'en');
  assert.equal(resolveLanguage('/', null), 'fr');
  assert.equal(resolveLanguage('/enfin', null), 'fr');
});

test('pathForLanguage only moves between the two home pages', () => {
  assert.equal(pathForLanguage('/', 'en'), '/en/');
  assert.equal(pathForLanguage('/en/', 'fr'), '/');
  assert.equal(pathForLanguage('/en', 'fr'), '/');
  assert.equal(pathForLanguage('/tiktok', 'en'), '/tiktok');
  assert.equal(pathForLanguage('/', 'fr'), '/');
});
