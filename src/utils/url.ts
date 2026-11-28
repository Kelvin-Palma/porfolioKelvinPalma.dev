// Antepone la ruta base del sitio (astro.config.mjs -> base) a las rutas internas,
// para que imágenes y enlaces funcionen igual en local y en GitHub Pages.
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "")
  return `${base}/${path.replace(/^\//, "")}`
}
