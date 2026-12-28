import assert from 'node:assert/strict';
import test from 'node:test';
import { cssTime } from '../../src/utils/css-time.ts';

test('a duration token reads the same before and after minifying', () => {
	// membrane.css says 600ms; the production build serves .6s.
	assert.equal(cssTime('600ms'), 600);
	assert.equal(cssTime('.6s'), 600);
	assert.equal(cssTime(' 0.15s '), 150);
	assert.equal(cssTime('1.6s'), 1600);
});

test('reduced motion and anything that is not a time mean no motion', () => {
	assert.equal(cssTime('0ms'), 0);
	assert.equal(cssTime('0s'), 0);
	assert.equal(cssTime(''), 0);
	assert.equal(cssTime('600'), 0);
	assert.equal(cssTime('var(--duration-slow)'), 0);
});
