import { useEffect, useMemo, useState } from 'react';
import { buildGithubWeeks, fetchGithubContributions } from '../lib/github';

export function useGithubContributions(username) {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading'); // loading | success | error

  useEffect(() => {
    let cancelled = false;
    fetchGithubContributions(username)
      .then((result) => {
        if (cancelled) return;
        setData(result);
        setStatus('success');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [username]);

  const weeks = useMemo(() => buildGithubWeeks(data?.contributions), [data]);

  return { data, status, weeks };
}
