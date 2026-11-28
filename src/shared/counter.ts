/**
 * Visitor counter as on the legacy sites (G-23): one request per browser, no cookies,
 * a localStorage flag remembers that this browser was counted. Never runs in development,
 * tests or automated browsers (navigator.webdriver), so CI and Playwright do not count.
 */
export const COUNTER_URL = 'https://wled-api.myhome-control.de/counter-api/counter.php';
export const COUNTER_KEY = 'visit_counted';

export function shouldCount(env: { dev: boolean; mode: string; webdriver: boolean; counted: boolean }): boolean {
  return !env.dev && env.mode !== 'test' && !env.webdriver && !env.counted;
}

export function countVisit(): void {
  try {
    const counted = localStorage.getItem(COUNTER_KEY) !== null;
    if (!shouldCount({ dev: import.meta.env.DEV, mode: import.meta.env.MODE, webdriver: navigator.webdriver === true, counted })) return;
    localStorage.setItem(COUNTER_KEY, '1');
    void fetch(COUNTER_URL, { method: 'GET', mode: 'no-cors', keepalive: true }).catch(() => undefined);
  } catch {
    /* storage blocked: do not count */
  }
}
