import { test } from 'node:test';
import assert from 'node:assert/strict';
import { formatStudyTime } from './study-time.mjs';

test('formats total minutes as hours and minutes', () => {
  assert.equal(formatStudyTime(['25', '45']), '1h 10m');
  assert.equal(formatStudyTime(['60', '0']), '1h 0m');
  assert.equal(formatStudyTime(['0']), '0h 0m');
});

test('rejects missing, fractional, negative, and oversized input', () => {
  for (const inputs of [[], ['2.5'], ['-1'], ['tea'], ['9007199254740992']]) {
    assert.throws(() => formatStudyTime(inputs));
  }
});
