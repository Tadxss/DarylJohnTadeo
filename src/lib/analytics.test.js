import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  incrementViewCount,
  registerLiveViewer,
  subscribeToLiveViewerCount,
  subscribeToViewCount,
} from './analytics';

const mockRef = { key: 'mock-ref' };
const removeFn = vi.fn();
const onDisconnectFn = vi.fn(() => ({ remove: removeFn }));

vi.mock('./firebase', () => ({ database: {} }));

vi.mock('firebase/database', () => ({
  ref: vi.fn(() => mockRef),
  push: vi.fn(() => mockRef),
  remove: vi.fn(),
  onDisconnect: (...args) => onDisconnectFn(...args),
  onValue: vi.fn(),
  runTransaction: vi.fn(),
}));

import { onValue, push, remove, runTransaction } from 'firebase/database';

describe('analytics', () => {
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('increments the view count via a transaction starting from zero', async () => {
    runTransaction.mockImplementation((_ref, updater) => {
      expect(updater(undefined)).toBe(1);
      expect(updater(5)).toBe(6);
      return Promise.resolve();
    });

    await incrementViewCount();

    expect(runTransaction).toHaveBeenCalled();
  });

  it('subscribes to the view count and defaults missing values to zero', () => {
    const callback = vi.fn();
    onValue.mockImplementation((_ref, successCb) => {
      successCb({ val: () => null });
      return vi.fn();
    });

    subscribeToViewCount(callback);

    expect(callback).toHaveBeenCalledWith(0);
  });

  it('registers a live viewer and removes it on disconnect or cleanup', () => {
    const cleanup = registerLiveViewer();

    expect(push).toHaveBeenCalled();
    expect(onDisconnectFn).toHaveBeenCalledWith(mockRef);
    expect(removeFn).toHaveBeenCalled();

    cleanup();
    expect(remove).toHaveBeenCalledWith(mockRef);
  });

  it('subscribes to the live viewer count derived from the snapshot value', () => {
    const callback = vi.fn();
    onValue.mockImplementation((_ref, successCb) => {
      successCb({ val: () => ({ a: true, b: true, c: true, d: true }) });
      return vi.fn();
    });

    subscribeToLiveViewerCount(callback);

    expect(callback).toHaveBeenCalledWith(4);
  });

  it('reports zero live viewers when the snapshot value is empty', () => {
    const callback = vi.fn();
    onValue.mockImplementation((_ref, successCb) => {
      successCb({ val: () => null });
      return vi.fn();
    });

    subscribeToLiveViewerCount(callback);

    expect(callback).toHaveBeenCalledWith(0);
  });
});
