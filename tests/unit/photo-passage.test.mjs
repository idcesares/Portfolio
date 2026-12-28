import assert from 'node:assert/strict';
import test from 'node:test';
import { colorName } from '../../src/utils/photo-passage.ts';

const at = (l, chroma, degrees) => {
	const hue = degrees * Math.PI / 180;
	return [l, chroma * Math.cos(hue), chroma * Math.sin(hue)];
};

test('a wall that is almost gray is not called red', () => {
	// The middle of the first photograph on /about/, where the page said "vermelho".
	assert.equal(colorName([0.6273, 0.02205, 0.01169]), 'cinza puxado para o vermelho');
	assert.equal(colorName(at(0.8, 0.03, 80)), 'cinza-claro puxado para o bege');
	assert.equal(colorName(at(0.3, 0.03, 250)), 'preto puxado para o azul');
});

test('clear colors and plain grays keep their short names', () => {
	assert.equal(colorName(at(0.6, 0.15, 28)), 'vermelho');
	assert.equal(colorName(at(0.35, 0.09, 20)), 'bordô');
	assert.equal(colorName(at(0.3, 0.09, 250)), 'azul bem escuro');
	assert.equal(colorName(at(0.95, 0.01, 250)), 'branco');
	assert.equal(colorName(at(0.6, 0.01, 28)), 'cinza');
});
