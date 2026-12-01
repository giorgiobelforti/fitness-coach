// Service worker registration with automatic updates.
// The SW calls skipWaiting/clientsClaim, so a new version takes control right away;
// we then reload the page once so the new code actually runs — but never in the
// middle of a workout or while a coach reply is pending.
import { getState, subscribe } from './store';

let reloadPending = false;

const safeToReload = () => {
  const s = getState();
  return !s.activeWorkout && !s.pendingJob;
};

function maybeReload() {
  if (reloadPending && safeToReload()) {
    reloadPending = false;
    location.reload();
  }
}

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator) || import.meta.env.DEV) return;
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker
    .register(`${import.meta.env.BASE_URL}sw.js`, { scope: import.meta.env.BASE_URL })
    .then((reg) => {
      const check = () => {
        if (document.visibilityState === 'visible') reg.update().catch(() => {});
      };
      document.addEventListener('visibilitychange', check);
      setInterval(check, 60 * 60 * 1000);
    })
    .catch(() => {});

  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController) return; // first install, nothing old running
    reloadPending = true;
    maybeReload();
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') maybeReload();
  });
  window.addEventListener('hashchange', maybeReload);
  // e.g. right after a workout ends or a coach reply arrives
  subscribe(() => setTimeout(maybeReload, 500));
}

/** Call when a workout ends or a coach job finishes. */
export const applyPendingUpdate = maybeReload;
