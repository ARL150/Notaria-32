import { DOCUMENT, inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Tramite } from '../data/tramites.data';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';

const SITIO = 'https://notaria32ags.com.mx';

/** Título, descripción, vista previa al compartir, URL canónica y datos estructurados de cada página. */
@Injectable({ providedIn: 'root' })
export class Titulos extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  override updateTitle(estado: RouterStateSnapshot): void {
    let ruta: ActivatedRouteSnapshot = estado.root;
    while (ruta.firstChild) ruta = ruta.firstChild;

    const nombre = this.buildTitle(estado);
    const titulo = nombre ? `${nombre} | Notaría 32` : 'Notaría 32 en Aguascalientes | Testamentos y escrituras';
    const descripcion: string =
      ruta.data['descripcion'] ?? ruta.data['articulo']?.resumen ?? ruta.data['tramite']?.descripcion ?? 'Notaría Pública 32 en Aguascalientes.';
    const camino = estado.url.split(/[?#]/)[0];
    const url = SITIO + (camino === '/' ? '/' : camino + '/');
    const existe = ruta.routeConfig?.path !== '**' && !['articulo', 'tramite'].some((d) => d in ruta.data && !ruta.data[d]);

    this.title.setTitle(titulo);
    this.meta.updateTag({ name: 'description', content: descripcion });
    this.meta.updateTag({ name: 'robots', content: existe ? 'index, follow, max-image-preview:large' : 'noindex' });
    this.meta.updateTag({ property: 'og:title', content: titulo });
    this.meta.updateTag({ property: 'og:description', content: descripcion });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:type', content: ruta.data['articulo'] ? 'article' : 'website' });
    this.canonica(url);
    this.esquema(url, nombre, ruta);
  }

  private canonica(url: string): void {
    let enlace = this.document.head.querySelector<HTMLLinkElement>('link[rel=canonical]');
    if (!enlace) {
      enlace = this.document.createElement('link');
      enlace.setAttribute('rel', 'canonical');
      this.document.head.appendChild(enlace);
    }
    enlace.setAttribute('href', url);
  }

  private esquema(url: string, nombre: string | undefined, ruta: ActivatedRouteSnapshot): void {
    this.document.getElementById('esquema-pagina')?.remove();
    if (!nombre || ruta.routeConfig?.path === '**') return;

    const articulo = ruta.data['articulo'];
    const tramite = ruta.data['tramite'] as Tramite | undefined;
    const niveles = [['Inicio', `${SITIO}/`], ...(articulo ? [['Blog', `${SITIO}/blog/`]] : []), ...(tramite ? [['Servicios', `${SITIO}/servicios/`]] : []), [nombre, url]];
    const grafo: object[] = [
      {
        '@type': 'BreadcrumbList',
        itemListElement: niveles.map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
      },
    ];
    if (articulo) {
      grafo.push({
        '@type': 'BlogPosting',
        headline: articulo.titulo,
        description: articulo.resumen,
        inLanguage: 'es-MX',
        mainEntityOfPage: url,
        image: `${SITIO}/images/compartir-2027.jpg`,
        publisher: { '@id': `${SITIO}/#notaria` },
      });
    }
    if (tramite) {
      grafo.push(
        {
          '@type': 'Service',
          name: `${tramite.nombre} en Aguascalientes`,
          serviceType: tramite.nombre,
          description: tramite.descripcion,
          url,
          areaServed: { '@type': 'City', name: 'Aguascalientes' },
          provider: { '@id': `${SITIO}/#notaria` },
        },
        {
          '@type': 'FAQPage',
          mainEntity: tramite.preguntas.map(({ pregunta, respuesta }) => ({
            '@type': 'Question',
            name: pregunta,
            acceptedAnswer: { '@type': 'Answer', text: respuesta },
          })),
        },
      );
    }
    const propio = ruta.data['esquema'] as (() => object) | undefined;
    if (propio) grafo.push(propio());

    const script = this.document.createElement('script');
    script.id = 'esquema-pagina';
    script.setAttribute('type', 'application/ld+json');
    script.textContent = JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c');
    this.document.head.appendChild(script);
  }
}
