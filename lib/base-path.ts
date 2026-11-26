/**
 * Base pública del sitio.
 *
 * En GitHub Pages el lector vive en `/aletheia-reader/`; en un dominio propio
 * la base es vacía. Next.js ya prefija `_next` y los enlaces, pero las rutas
 * que construimos a mano (datos, workers, service worker) necesitan esto.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  if (!BASE_PATH) return path;
  if (path === '/') return `${BASE_PATH}/`;
  return `${BASE_PATH}${path}`;
}
