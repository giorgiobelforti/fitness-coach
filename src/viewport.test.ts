import { describe, expect, it } from 'vitest';
import { keyboardOpen } from './viewport';

describe('keyboardOpen', () => {
  it('iOS: il visual viewport si riduce sotto il layout viewport', () => {
    expect(keyboardOpen(844, 508, false, true)).toBe(true);
  });
  it('barra degli indirizzi o piccole variazioni non contano', () => {
    expect(keyboardOpen(844, 780, false, true)).toBe(false);
  });
  it('Android con resizes-content: altezze uguali, conta il fuoco su un campo (solo touch)', () => {
    expect(keyboardOpen(500, 500, true, true)).toBe(true);
    expect(keyboardOpen(500, 500, true, false)).toBe(false);
    expect(keyboardOpen(844, 844, false, true)).toBe(false);
  });
});
