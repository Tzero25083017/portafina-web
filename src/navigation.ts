import { useSyncExternalStore } from 'react';
import type { MouseEvent } from 'react';

window.history.scrollRestoration = 'manual';

function followsInCurrentTab(event: MouseEvent<HTMLAnchorElement>) {
  return !event.defaultPrevented && event.button === 0 &&
    !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function openRpg(event: MouseEvent<HTMLAnchorElement>) {
  if (!followsInCurrentTab(event)) return;
  event.preventDefault();
  window.history.replaceState({ ...window.history.state, storyScroll: window.scrollY }, '');
  window.history.pushState({ fromStory: true }, '', '#rpg');
  window.dispatchEvent(new Event('popstate'));
}

export function returnToStory(event: MouseEvent<HTMLAnchorElement>) {
  if (!followsInCurrentTab(event) || !window.history.state?.fromStory) return;
  event.preventDefault();
  window.history.back();
}

export const navigation = [
  { label: 'キャラクター', headerLabel: 'キャラクター', english: 'CHARACTER', frame: '17:6', href: '#top2' },
  { label: '作品の記録', headerLabel: 'ストーリー', english: 'MEMORIES', frame: '43:74', href: '#story' },
  { label: '技術サポート', headerLabel: '技術サポート', english: 'SUPPORT', frame: '43:114', href: '#sup' },
];

function subscribe(listener: () => void) {
  window.addEventListener('hashchange', listener);
  window.addEventListener('popstate', listener);
  return () => {
    window.removeEventListener('hashchange', listener);
    window.removeEventListener('popstate', listener);
  };
}

export function usePage() {
  return useSyncExternalStore(subscribe, () => {
    if (window.location.hash === '#top2') return 'top2';
    if (window.location.hash === '#story') return 'story';
    if (window.location.hash === '#sup') return 'sup';
    if (window.location.hash === '#rpg') return 'rpg';
    return 'top';
  });
}
