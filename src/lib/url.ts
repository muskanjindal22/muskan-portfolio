/** Prefix a site-relative path with Astro's configured `base` (GitHub Pages sub-path). */
export function withBase(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  const clean = path.replace(/^\/+/, '');
  return clean ? `${base}/${clean}` : `${base}/`;
}

/** Absolute URL on the deployed site (for canonical, Open Graph, JSON-LD). */
export function absolute(path: string, site: URL | undefined): string {
  return new URL(withBase(path), site ?? 'http://localhost:4321').href;
}
