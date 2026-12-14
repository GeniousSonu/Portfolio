import { describe, it, expect } from 'vitest';
import { formatWpOrgDate } from '../src/lib/wporg.js';

describe('formatWpOrgDate', () => {
  it('parses the WordPress.org "YYYY-MM-DD h:mmam GMT" format that new Date() rejects', () => {
    expect(formatWpOrgDate('2026-10-21 12:38pm GMT')).toBe('October 21, 2026');
  });

  it('returns null for missing or malformed values instead of "Invalid Date"', () => {
    expect(formatWpOrgDate(undefined)).toBeNull();
    expect(formatWpOrgDate('not a date')).toBeNull();
  });
});
