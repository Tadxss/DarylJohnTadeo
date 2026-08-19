import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useVisitorStats } from './useVisitorStats';
import {
  incrementViewCount,
  registerLiveViewer,
  subscribeToLiveViewerCount,
  subscribeToViewCount,
} from '../lib/analytics';

vi.mock('../lib/analytics', () => ({
  incrementViewCount: vi.fn().mockResolvedValue(undefined),
  registerLiveViewer: vi.fn(() => vi.fn()),
  subscribeToViewCount: vi.fn(),
  subscribeToLiveViewerCount: vi.fn(() => vi.fn()),
}));

describe('useVisitorStats', () => {
  beforeEach(() => {
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.resetAllMocks();
  });

  it('increments the view count once per session and reports the live totals', async () => {
    subscribeToViewCount.mockImplementation((callback) => {
      callback(42);
      return vi.fn();
    });
    subscribeToLiveViewerCount.mockImplementation((callback) => {
      callback(3);
      return vi.fn();
    });

    const { result } = renderHook(() => useVisitorStats());

    expect(registerLiveViewer).toHaveBeenCalled();
    expect(incrementViewCount).toHaveBeenCalledTimes(1);
    await waitFor(() => expect(result.current.status).toBe('success'));
    expect(result.current.viewCount).toBe(42);
    expect(result.current.liveViewers).toBe(3);
  });

  it('does not increment the view count again within the same session', () => {
    subscribeToViewCount.mockReturnValue(vi.fn());
    sessionStorage.setItem('portfolio-view-counted', '1');

    renderHook(() => useVisitorStats());

    expect(incrementViewCount).not.toHaveBeenCalled();
  });

  it('sets an error status when the view count subscription fails', async () => {
    incrementViewCount.mockResolvedValue(undefined);
    subscribeToViewCount.mockImplementation((_callback, onError) => {
      onError(new Error('permission denied'));
      return vi.fn();
    });
    subscribeToLiveViewerCount.mockReturnValue(vi.fn());

    const { result } = renderHook(() => useVisitorStats());

    await waitFor(() => expect(result.current.status).toBe('error'));
  });
});
