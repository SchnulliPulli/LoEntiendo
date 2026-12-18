import { describe, expect, it } from 'vitest';
import { isValidOrder } from './order';
describe('order', () => {
  const w = ['Hoy', 'como', 'pasta'];
  it('Zeitangabe vorn oder hinten', () => {
    expect(isValidOrder(['Hoy', 'como', 'pasta'], w)).toBe(true);
    expect(isValidOrder(['como', 'pasta', 'hoy'], w)).toBe(true);
    expect(isValidOrder(['pasta', 'como', 'Hoy'], w)).toBe(false);
  });
  it('alts', () => { expect(isValidOrder(['pasta', 'como', 'yo'], ['yo', 'como', 'pasta'], [['pasta', 'como', 'yo']])).toBe(true); });
});
