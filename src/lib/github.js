export async function fetchGithubContributions(username) {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${username}?y=last`);
  if (!res.ok) throw new Error('GitHub contributions request failed');
  return res.json();
}

export function buildGithubWeeks(contributions) {
  if (!contributions?.length) return [];
  const weeks = [];
  let currentWeek = [];
  contributions.forEach((day, index) => {
    const dayOfWeek = new Date(day.date + 'T00:00:00').getDay();
    if (index === 0) {
      for (let i = 0; i < dayOfWeek; i++) currentWeek.push(null);
    }
    currentWeek.push(day);
    if (dayOfWeek === 6) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });
  if (currentWeek.length) weeks.push(currentWeek);
  return weeks;
}

export function githubDotClass(level) {
  switch (level) {
    case 4:
      return 'bg-signal';
    case 3:
      return 'bg-signal/70';
    case 2:
      return 'bg-signal/40';
    case 1:
      return 'bg-bone/30';
    default:
      return 'bg-bone/10';
  }
}
