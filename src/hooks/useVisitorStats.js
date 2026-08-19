import { useEffect, useState } from 'react';
import {
  incrementViewCount,
  registerLiveViewer,
  subscribeToLiveViewerCount,
  subscribeToViewCount,
} from '../lib/analytics';

const VIEW_COUNTED_KEY = 'portfolio-view-counted';

export function useVisitorStats() {
  const [viewCount, setViewCount] = useState(0);
  const [liveViewers, setLiveViewers] = useState(0);
  const [status, setStatus] = useState('loading'); // loading | success | error

  useEffect(() => {
    let cancelled = false;
    const unregisterViewer = registerLiveViewer();

    if (!sessionStorage.getItem(VIEW_COUNTED_KEY)) {
      sessionStorage.setItem(VIEW_COUNTED_KEY, '1');
      incrementViewCount().catch(() => {});
    }

    const unsubscribeViewCount = subscribeToViewCount(
      (count) => {
        if (cancelled) return;
        setViewCount(count);
        setStatus('success');
      },
      () => {
        if (!cancelled) setStatus('error');
      }
    );
    const unsubscribeLiveViewers = subscribeToLiveViewerCount((count) => {
      if (cancelled) return;
      setLiveViewers(count);
    });

    return () => {
      cancelled = true;
      unregisterViewer();
      unsubscribeViewCount();
      unsubscribeLiveViewers();
    };
  }, []);

  return { viewCount, liveViewers, status };
}
