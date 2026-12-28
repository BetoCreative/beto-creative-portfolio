const EXTERNAL_OR_FRAGMENT_RE = /^(?:https?:\/\/|mailto:|tel:|#)/i;

/**
 * Prefix root-relative internal routes and asset paths with Astro's BASE_URL,
 * leaving external URLs, mailto/tel links, and hash fragments untouched.
 */
export function withBase(path: string, baseOverride?: string): string {
  const base = baseOverride ?? import.meta.env.BASE_URL ?? '/';
  const normalizedBase = base.replace(/\/+$/, '');

  if (!path) {
    return normalizedBase ? `${normalizedBase}/` : '/';
  }

  if (EXTERNAL_OR_FRAGMENT_RE.test(path)) {
    return path;
  }

  if (path === '/') {
    return normalizedBase ? `${normalizedBase}/` : '/';
  }

  const cleanPath = path.replace(/^\/+/, '');
  return `${normalizedBase}/${cleanPath}`;
}
