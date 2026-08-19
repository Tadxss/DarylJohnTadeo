import { onDisconnect, onValue, push, ref, remove, runTransaction } from 'firebase/database';
import { database } from './firebase';

export async function incrementViewCount() {
  const countRef = ref(database, 'stats/viewCount');
  await runTransaction(countRef, (current) => (current || 0) + 1);
}

export function subscribeToViewCount(callback, onError) {
  const countRef = ref(database, 'stats/viewCount');
  return onValue(countRef, (snapshot) => callback(snapshot.val() || 0), onError);
}

export function registerLiveViewer() {
  const viewerRef = push(ref(database, 'liveViewers'), true);
  onDisconnect(viewerRef).remove();
  return () => remove(viewerRef);
}

export function subscribeToLiveViewerCount(callback, onError) {
  const viewersRef = ref(database, 'liveViewers');
  return onValue(
    viewersRef,
    (snapshot) => {
      const value = snapshot.val();
      callback(value ? Object.keys(value).length : 0);
    },
    onError
  );
}
