import { describe, it, expect } from 'vitest';
import { add, subtract, multiply, divide, power, clamp } from './calculator';

describe('calculator', () => {
  it('adds two numbers', () => {
    expect(add(2, 3)).toBe(5);
  });

  it('subtracts two numbers', () => {
    expect(subtract(10, 4)).toBe(6);
  });

  it('multiplies two numbers', () => {
    expect(multiply(3, 4)).toBe(12);
  });

  it('divides two numbers', () => {
    expect(divide(10, 2)).toBe(5);
  });

  it('throws on divide by zero', () => {
    expect(() => divide(5, 0)).toThrow('Division by zero');
  });

  it('raises to power', () => {
    expect(power(2, 3)).toBe(8);
  });

  it('clamps a value', () => {
    expect(clamp(15, 0, 10)).toBe(10);
    expect(clamp(-5, 0, 10)).toBe(0);
    expect(clamp(5, 0, 10)).toBe(5);
  });
});
