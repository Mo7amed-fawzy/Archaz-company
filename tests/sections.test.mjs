import assert from 'node:assert/strict';
import test from 'node:test';
import { navigationSections, sectionForHash, scrollToSection } from '../src/lib/sections.ts';

test('section context includes project and privacy deep links', () => {
  for (const { id } of navigationSections) assert.equal(sectionForHash(`#${id}`), id);
  assert.equal(sectionForHash('#project-jonathan-villa'), 'work');
  assert.equal(sectionForHash('#privacy'), 'contact');
  assert.equal(sectionForHash('#missing'), 'home');
  assert.equal(sectionForHash(''), 'home');
});

test('anchor navigation preserves history state, avoids a page reset and respects reduced motion', () => {
  const calls = [];
  const heading = { setAttribute: (...args) => calls.push(['attribute', ...args]), focus: options => calls.push(['focus', options]) };
  const target = { scrollIntoView: options => calls.push(['scroll', options]), querySelector: () => heading };
  const previousWindow = globalThis.window;
  const previousDocument = globalThis.document;
  const previousDetails = globalThis.HTMLDetailsElement;
  let reducedMotion = false;
  const state = { __NA: true, tree: 'existing-next-router-state' };
  globalThis.HTMLDetailsElement = class {};
  globalThis.document = { getElementById: id => id === 'work' ? target : null };
  globalThis.window = {
    location: { hash: '#home' },
    matchMedia: () => ({ matches: reducedMotion }),
    history: { state, pushState: (...args) => calls.push(['history', ...args]) },
  };
  try {
    scrollToSection('work');
    assert.deepEqual(calls, [
      ['history', state, '', '#work'],
      ['scroll', { behavior: 'smooth', block: 'start' }],
      ['attribute', 'tabindex', '-1'],
      ['focus', { preventScroll: true }],
    ]);
    calls.length = 0;
    reducedMotion = true;
    globalThis.window.location.hash = '#work';
    scrollToSection('work');
    assert.equal(calls[0][0], 'scroll');
    assert.equal(calls[0][1].behavior, 'instant');
    calls.length = 0;
    scrollToSection('missing');
    assert.deepEqual(calls, []);
  } finally {
    globalThis.window = previousWindow;
    globalThis.document = previousDocument;
    globalThis.HTMLDetailsElement = previousDetails;
  }
});
