import { LOCALE, type Locale } from './i18n.ts'

/**
 * Astro's `base` (e.g. `/my-repo/` on GitHub project pages), always with a
 * trailing slash. `/` when no base is set, and in plain Node (tests).
 */
const BASE = (import.meta.env?.BASE_URL ?? '/').replace(/\/?$/, '/')

/**
 * Site-root path → path under `base`: `/blog/` → `/my-repo/blog/`.
 * Full URLs, `#anchors`, relative paths and already-prefixed paths pass
 * through, so it is safe on any href, more than once.
 */
export function withBase(path: string, base = BASE): string {
  if (!path.startsWith('/') || path.startsWith('//') || path.startsWith(base))
    return path
  return base + path.slice(1)
}

/** Request pathname → site-root path: `/my-repo/blog/` → `/blog/`. */
export function stripBase(pathname: string, base = BASE): string {
  return pathname.startsWith(base)
    ? `/${pathname.slice(base.length)}`
    : pathname
}

/** Adds the non-default locale prefix while retaining the configured base path. */
export function withLocale(
  path: string,
  locale: Locale = LOCALE,
  base = BASE,
): string {
  if (!path.startsWith('/') || path.startsWith('//'))
    return withBase(path, base)

  const suffixIndex = path.search(/[?#]/)
  const pathname = suffixIndex === -1 ? path : path.slice(0, suffixIndex)
  const suffix = suffixIndex === -1 ? '' : path.slice(suffixIndex)
  const sitePath = stripBase(pathname, base).replace(
    /^\/(?:en|es|pt-br)(?=\/|$)/i,
    '',
  )
  const normalizedPath = sitePath || '/'
  const prefix = locale === LOCALE ? '' : `/${locale}`

  return withBase(`${prefix}${normalizedPath}${suffix}`, base)
}
