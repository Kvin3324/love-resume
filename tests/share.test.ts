import assert from 'node:assert/strict';
import { test } from 'node:test';
import { homeUrl } from '../src/config';
import { sharePdf, type ShareNavigator } from '../src/utils/share';

const file = { name: 'cv.pdf' } as File;
const text = 'Mon CV https://loveresume.fr/';

const fakeNavigator = (options: {
  canShare?: boolean;
  shareError?: Error;
  noShare?: boolean;
  clipboard?: 'ok' | 'error';
}) => {
  const shared: ShareData[] = [];
  const copied: string[] = [];
  const nav: { -readonly [Key in keyof ShareNavigator]: ShareNavigator[Key] } = {};
  if (!options.noShare) {
    nav.share = async (data) => {
      shared.push(data ?? {});
      if (options.shareError) throw options.shareError;
    };
  }
  if (options.canShare !== undefined) nav.canShare = () => options.canShare as boolean;
  if (options.clipboard) {
    nav.clipboard = {
      writeText: async (value: string) => {
        if (options.clipboard === 'error') throw new Error('denied');
        copied.push(value);
      }
    } as Clipboard;
  }
  return { nav, shared, copied };
};

const namedError = (name: string): Error => Object.assign(new Error(name), { name });

test('homeUrl follows the language', () => {
  assert.equal(homeUrl('fr'), 'https://loveresume.fr/');
  assert.equal(homeUrl('en'), 'https://loveresume.fr/en/');
});

test('shares the PDF when files are supported', async () => {
  const { nav, shared } = fakeNavigator({ canShare: true });
  assert.equal(await sharePdf(file, text, nav), 'shared');
  assert.deepEqual(shared, [{ files: [file], text }]);
});

test('shares only the text when files are not supported', async () => {
  for (const canShare of [false, undefined]) {
    const { nav, shared } = fakeNavigator({ canShare });
    assert.equal(await sharePdf(file, text, nav), 'shared');
    assert.deepEqual(shared, [{ text }]);
  }
});

test('closing the share sheet is silent', async () => {
  const { nav, copied } = fakeNavigator({ shareError: namedError('AbortError'), clipboard: 'ok' });
  assert.equal(await sharePdf(file, text, nav), 'cancelled');
  assert.deepEqual(copied, []);
});

test('falls back to the clipboard', async () => {
  for (const options of [{ shareError: namedError('NotAllowedError') }, { noShare: true }]) {
    const { nav, copied } = fakeNavigator({ ...options, clipboard: 'ok' });
    assert.equal(await sharePdf(file, text, nav), 'copied');
    assert.deepEqual(copied, [text]);
  }
});

test('reports a failure when nothing works', async () => {
  for (const clipboard of [undefined, 'error'] as const) {
    const { nav } = fakeNavigator({ noShare: true, clipboard });
    assert.equal(await sharePdf(file, text, nav), 'failed');
  }
});
