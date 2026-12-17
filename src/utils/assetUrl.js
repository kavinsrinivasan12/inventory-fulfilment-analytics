/**
 * Resolves a static asset path in /public/ against Vite's configured BASE_URL
 * so assets work cleanly both locally and on GitHub Pages subpaths.
 */
export function assetUrl(relativePath) {
  const base = import.meta.env.BASE_URL || './'
  const cleanBase = base.endsWith('/') ? base : `${base}/`
  const cleanPath = relativePath.replace(/^\/+/, '')
  return `${cleanBase}${cleanPath}`
}
