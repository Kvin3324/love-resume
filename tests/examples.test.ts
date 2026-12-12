import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GUIDE_EXAMPLES, findGuideExample } from '../src/content/examples';
import { censorText } from '../src/utils/profanityFilter';

const unique = (values: string[]): number => new Set(values).size;

test('guide examples are complete and distinct', () => {
  assert.equal(GUIDE_EXAMPLES.length, 5);
  assert.equal(unique(GUIDE_EXAMPLES.map(({ slug }) => slug)), 5);
  assert.equal(unique(GUIDE_EXAMPLES.map(({ path }) => path)), 5);
  assert.equal(unique(GUIDE_EXAMPLES.map(({ form }) => form.bio)), 5);

  for (const { slug, path, language, form } of GUIDE_EXAMPLES) {
    assert.equal(path, language === 'en' ? `/en/${slug}` : `/${slug}`);
    assert.ok(form.fullName && form.role && form.bio, slug);
    assert.ok(form.personalityTraits.length >= 3, slug);
    assert.ok(form.values.length >= 3, slug);
    assert.ok(form.coupleSkills.length >= 3, slug);
    assert.ok(form.relationships.length >= 1, slug);
    assert.ok(form.references.length >= 1, slug);
    const ids = [...form.relationships, ...form.references, ...form.coupleSkills].map(({ id }) => id);
    assert.equal(unique(ids), ids.length, slug);
  }
});

test('the profanity filter leaves guide examples untouched', () => {
  const texts = (value: unknown): string[] =>
    typeof value === 'string'
      ? [value]
      : value && typeof value === 'object'
        ? Object.values(value).flatMap(texts)
        : [];
  for (const { form } of GUIDE_EXAMPLES) {
    for (const text of texts(form)) assert.equal(censorText(text), text);
  }
});

test('findGuideExample ignores unknown slugs', () => {
  assert.equal(findGuideExample('cv-petit-ami')?.language, 'fr');
  assert.equal(findGuideExample('nope'), undefined);
  assert.equal(findGuideExample(null), undefined);
});

test('the Valentine example keeps names visible: it is written for one person', () => {
  assert.equal(findGuideExample('idee-saint-valentin')?.form.privacy, 'public');
  assert.equal(findGuideExample('cv-petit-ami')?.form.privacy, 'semi-private');
});
