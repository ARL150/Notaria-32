import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { Home } from './components/home/home';
import { Servicios } from './components/servicios/servicios';
import { SobreNosotros } from './components/sobre-nosotros/sobre-nosotros';
import { ContactoRedes } from './components/contacto-redes/contacto-redes';
import { Faq } from './components/faq/faq';
import { Ubicacion } from './components/ubicacion/ubicacion';
import { PREGUNTAS } from './data/preguntas.data';
import { TRAMITES } from './data/tramites.data';
import { AREAS } from './data/servicios.data';
import { ARTICULOS } from './data/articulos.data';

const buscarArticulo = (ruta: ActivatedRouteSnapshot) =>
  ARTICULOS.find((a) => a.slug === ruta.paramMap.get('slug'));

const esquemaServicios = () => ({
  '@type': 'OfferCatalog',
  name: 'Servicios notariales',
  itemListElement: AREAS.map((area) => ({
    '@type': 'OfferCatalog',
    name: area.categoria,
    itemListElement: area.items.map(({ nombre, descripcion }) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: nombre, description: descripcion, provider: { '@id': 'https://notaria32ags.com.mx/#notaria' } },
    })),
  })),
});

const buscarTramite = (ruta: ActivatedRouteSnapshot) =>
  TRAMITES.find((t) => t.slug === ruta.paramMap.get('slug'));

const esquemaPreguntas = () => ({
  '@type': 'FAQPage',
  mainEntity: PREGUNTAS.map(({ pregunta, respuesta }) => ({
    '@type': 'Question',
    name: pregunta,
    acceptedAnswer: { '@type': 'Answer', text: respuesta },
  })),
});

/* `pagina: true` indica a la sección que se muestra sola y su título es el h1. */
export const routes: Routes = [
  /* Dirección anterior del inicio: se conserva para enlaces ya compartidos */
  { path: 'home', redirectTo: '/', pathMatch: 'full' },
  {
    path: '',
    pathMatch: 'full',
    component: Home,
    data: { descripcion: 'Notaría Pública 32 en Aguascalientes: compraventas, testamentos, poderes, sociedades y certificaciones. Consulta horario, ubicación y contacto.' },
  },
  {
    path: 'servicios',
    component: Servicios,
    title: 'Servicios notariales en Aguascalientes',
    data: { pagina: true, esquema: esquemaServicios, descripcion: 'Servicios de la Notaría 32: derecho inmobiliario, actos personales y familiares, actos mercantiles y certificaciones.' },
  },
  {
    path: 'servicios/:slug',
    title: (ruta) => {
      const tramite = buscarTramite(ruta);
      return tramite ? `${tramite.nombre} en Aguascalientes` : 'Trámite no encontrado';
    },
    resolve: { tramite: buscarTramite },
    loadComponent: () => import('./components/tramite/tramite').then((m) => m.TramiteDetalle),
  },
  {
    path: 'nosotros',
    component: SobreNosotros,
    title: 'Nosotros',
    data: { descripcion: 'Conoce la Notaría Pública 32 de Aguascalientes y a su notaria titular, Mtra. Graciela González del Villar.' },
  },
  {
    path: 'preguntas',
    component: Faq,
    title: 'Preguntas frecuentes',
    data: { pagina: true, esquema: esquemaPreguntas, descripcion: 'Respuestas sobre testamentos, poderes, compraventas, costos y tiempos en la Notaría 32 de Aguascalientes.' },
  },
  {
    path: 'blog',
    title: 'Blog',
    data: { descripcion: 'Testamentos, poderes, sucesiones y escrituras, explicados por la Notaría 32.' },
    loadComponent: () => import('./components/blog/blog').then((m) => m.Blog),
  },
  {
    path: 'blog/:slug',
    title: (ruta) => buscarArticulo(ruta)?.titulo ?? 'Artículo no encontrado',
    resolve: { articulo: buscarArticulo },
    loadComponent: () => import('./components/blog/articulo').then((m) => m.ArticuloBlog),
  },
  {
    path: 'contacto',
    component: ContactoRedes,
    title: 'Contacto y horario',
    data: { pagina: true, descripcion: 'Teléfono, WhatsApp, correo, horario y formas de pago de la Notaría 32 en Aguascalientes.' },
  },
  {
    path: 'ubicacion',
    component: Ubicacion,
    title: 'Ubicación en Aguascalientes',
    data: { pagina: true, descripcion: 'Cómo llegar a la Notaría 32: Plaza Kristal, Av. Adolfo López Mateos Ote. 1001, Aguascalientes.' },
  },
  {
    path: 'privacidad',
    title: 'Aviso de privacidad',
    data: { descripcion: 'Aviso de privacidad de la Notaría 32 de Aguascalientes: qué datos trata, para qué y cómo ejercer tus derechos ARCO.' },
    loadComponent: () => import('./components/privacidad/privacidad').then((m) => m.Privacidad),
  },
  {
    path: '**',
    title: 'Página no encontrada',
    loadComponent: () => import('./components/no-encontrada/no-encontrada').then((m) => m.NoEncontrada),
  },
];
