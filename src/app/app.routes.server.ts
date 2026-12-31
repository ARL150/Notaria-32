import { RenderMode, ServerRoute } from '@angular/ssr';
import { ARTICULOS } from './data/articulos.data';
import { TRAMITES } from './data/tramites.data';

/* Todas las páginas se generan como HTML al compilar: así las leen Google y WhatsApp. */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'blog/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => ARTICULOS.map(({ slug }) => ({ slug })),
  },
  {
    path: 'servicios/:slug',
    renderMode: RenderMode.Prerender,
    getPrerenderParams: async () => TRAMITES.map(({ slug }) => ({ slug })),
  },
  ...['', 'home', 'servicios', 'nosotros', 'preguntas', 'blog', 'contacto', 'ubicacion', 'privacidad'].map(
    (path): ServerRoute => ({ path, renderMode: RenderMode.Prerender }),
  ),
  { path: '**', renderMode: RenderMode.Client },
];
