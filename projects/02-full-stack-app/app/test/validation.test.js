import { test } from 'node:test';
import assert from 'node:assert/strict';
import { taskTitle } from '../server/validation.js';

test('trims task titles and allows the length limit', () => {
  assert.equal(taskTitle('  Read  '), 'Read');
  assert.equal(taskTitle('a'.repeat(120)), 'a'.repeat(120));
});

test('rejects missing, blank, invalid, and oversized titles', () => {
  for (const title of [null, 42, '  ', 'a'.repeat(121), 'a\0a']) {
    assert.equal(taskTitle(title), null);
  }
});
