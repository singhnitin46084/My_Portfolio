/**
 * Resolves a root-relative public or asset path against Vite's configured base URL.
 * Works identically at `/` in AI Studio and on `https://<user>.github.io/<repo>/`.
 */
export function withBase(assetPath: string): string {
  if (!assetPath || /^https?:\/\//i.test(assetPath) || assetPath.startsWith('data:')) {
    return assetPath;
  }
  const base = import.meta.env.BASE_URL || '/';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const cleanPath = assetPath.replace(/^\/+/, '');
  return `${normalizedBase}${cleanPath}`;
}
