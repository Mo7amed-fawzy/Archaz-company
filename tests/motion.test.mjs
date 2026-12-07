import assert from 'node:assert/strict';
import test from 'node:test';
import { easeReveal } from '../src/lib/motion.ts';

test('the finite concept reveal progresses smoothly and settles at the final image', () => {
  assert.equal(easeReveal(-1), 0);
  assert.equal(easeReveal(0), 0);
  assert(easeReveal(0.5) > 0.5);
  assert.equal(easeReveal(1), 1);
  assert.equal(easeReveal(2), 1);
  const frames = Array.from({ length: 21 }, (_, index) => easeReveal(index / 20));
  assert(frames.every((value, index) => index === 0 || value >= frames[index - 1]));
});
