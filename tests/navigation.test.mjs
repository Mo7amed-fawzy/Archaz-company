import assert from 'node:assert/strict';
import test from 'node:test';
import { shouldResetPageScroll } from '../src/lib/navigation.ts';

test('opening a different page starts at its beginning', () => {
  assert.equal(shouldResetPageScroll('/ar', '/ar/projects', null, ''), true);
  assert.equal(shouldResetPageScroll('/ar/projects', '/ar/services/design', null, ''), true);
  assert.equal(shouldResetPageScroll('/ar/projects/a', '/ar/projects/b', null, ''), true);
});

test('browser history navigation retains its restored position', () => {
  assert.equal(shouldResetPageScroll('/ar/projects/a', '/ar/projects', '/ar/projects', ''), false);
  assert.equal(shouldResetPageScroll('/ar', '/ar/projects', '/ar/projects', ''), false);
});

test('refreshes, query changes, current-page links and anchors do not trigger a reset', () => {
  assert.equal(shouldResetPageScroll(null, '/ar/projects', null, ''), false);
  assert.equal(shouldResetPageScroll('/ar/projects', '/ar/projects', null, ''), false);
  assert.equal(shouldResetPageScroll('/ar', '/ar/projects', null, '#selected'), false);
});

test('a query-only history event cannot suppress the next normal navigation', () => {
  assert.equal(shouldResetPageScroll('/ar/projects', '/ar/about', '/ar/projects', ''), true);
});
