import { describe, expect, it } from 'vitest';
import { buildGithubWeeks, githubDotClass } from './github';

function contributionDay(date) {
  return { date, count: 1, level: 1 };
}

describe('buildGithubWeeks', () => {
  it('returns an empty array when there are no contributions', () => {
    expect(buildGithubWeeks(undefined)).toEqual([]);
    expect(buildGithubWeeks([])).toEqual([]);
  });

  it('groups contiguous days into weeks ending on Saturday, padding the first week', () => {
    // 2024-01-01 is a Monday; data is contiguous through 2024-01-08 (Monday).
    const days = [
      '2024-01-01',
      '2024-01-02',
      '2024-01-03',
      '2024-01-04',
      '2024-01-05',
      '2024-01-06', // Saturday — closes the first week
      '2024-01-07', // Sunday — starts the next week
      '2024-01-08',
    ].map(contributionDay);

    const weeks = buildGithubWeeks(days);

    expect(weeks).toHaveLength(2);
    expect(weeks[0]).toHaveLength(7);
    expect(weeks[0][0]).toBeNull();
    expect(weeks[0][1]).toEqual(days[0]);
    expect(weeks[0][6]).toEqual(days[5]);
    expect(weeks[1]).toEqual([days[6], days[7]]);
  });
});

describe('githubDotClass', () => {
  it('maps contribution levels to intensity classes', () => {
    expect(githubDotClass(4)).toBe('bg-signal');
    expect(githubDotClass(1)).toBe('bg-bone/30');
    expect(githubDotClass(0)).toBe('bg-bone/10');
    expect(githubDotClass(undefined)).toBe('bg-bone/10');
  });
});
