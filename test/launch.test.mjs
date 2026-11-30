import test from 'node:test'; import assert from 'node:assert/strict';
import { discipleLive, DISCIPLE_LAUNCH } from '../lib/launch.js';
test('Disciple launch is 12:00 PM CST on Dec 1 2026', () => assert.equal(new Date(DISCIPLE_LAUNCH).toISOString(), '2026-12-01T18:00:00.000Z'));
test('hidden on production before launch, live at and after', () => {
  assert.equal(discipleLive(DISCIPLE_LAUNCH - 1, 'production'), false);
  assert.equal(discipleLive(DISCIPLE_LAUNCH, 'production'), true);
  assert.equal(discipleLive(DISCIPLE_LAUNCH - 1, undefined), false);
});
test('preview deployments always show it', () => assert.equal(discipleLive(0, 'preview'), true));
