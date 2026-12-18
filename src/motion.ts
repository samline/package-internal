import { isBrowser, noop } from './env.js'

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export const mediaQuery = (query: string): MediaQueryList | null =>
  isBrowser() && typeof window.matchMedia === 'function' ? window.matchMedia(query) : null

/** True when the visitor asked the system to reduce motion. False without a DOM. */
export const prefersReducedMotion = (): boolean =>
  mediaQuery(REDUCED_MOTION_QUERY)?.matches ?? false

/** Call `listener` whenever the preference changes. Returns an unsubscribe function. */
export const onReducedMotionChange = (listener: (reduced: boolean) => void): (() => void) => {
  const query = mediaQuery(REDUCED_MOTION_QUERY)
  if (!query) return noop
  const handler = (event: MediaQueryListEvent) => listener(event.matches)
  query.addEventListener('change', handler)
  return () => query.removeEventListener('change', handler)
}
