import { describe, it, expect } from 'vitest';
import { formatDate, truncate, capitalize, slugify } from './format-utils';

describe('format-utils', () => {
  it('formats a date as YYYY-MM-DD', () => {
    const d = new Date('2026-12-15T00:00:00Z');
    expect(formatDate(d)).toBe('2026-12-15');
  });

  it('truncates a long string', () => {
    expect(truncate('Hello World', 8)).toBe('Hello...');
    expect(truncate('Hi', 8)).toBe('Hi');
  });

  it('capitalizes first letter', () => {
    expect(capitalize('hello')).toBe('Hello');
    expect(capitalize('WORLD')).toBe('World');
  });

  it('slugifies a string', () => {
    expect(slugify('Hello World!')).toBe('hello-world');
    expect(slugify('  spaces  ')).toBe('spaces');
  });
});
