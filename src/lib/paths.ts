/** Prefix a root-relative asset or page path with Astro's configured base. */
export function withBase(path = ''): string {
  const rawBase = import.meta.env.BASE_URL || '/';
  const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  return `${base}${path.replace(/^\//, '')}`;
}
