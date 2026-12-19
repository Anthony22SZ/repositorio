/**
 * Agrega la ruta base del sitio a una ruta de /public.
 *
 * En GitHub Pages un repositorio llamado "portafolio" se publica en
 * https://usuario.github.io/portafolio/, así que '/projects/x.jpg' debe convertirse
 * en '/portafolio/projects/x.jpg'. En local y en un repositorio usuario.github.io
 * la base es '/' y la ruta queda igual. Los enlaces externos (https://...) no se tocan.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}${path}`;
}
