import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, TitleStrategy, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { Titulos } from './core/titulos';
import { AREAS } from './data/servicios.data';
import { TRAMITES } from './data/tramites.data';
import { ARTICULOS } from './data/articulos.data';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: Titulos },
      ],
    });
  });

  it('acredita a Softnext en el pie de página', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    const enlace = (fixture.nativeElement as HTMLElement).querySelector('footer a[href="https://www.softnext.tech/"]');
    expect(enlace?.textContent).toContain('Desarrollado por Softnext');
  });

  for (const ruta of ['/', '/servicios', '/nosotros', '/preguntas', '/blog', '/contacto', '/ubicacion', '/no-existe']) {
    it(`muestra un solo h1 en ${ruta}`, async () => {
      const harness = await RouterTestingHarness.create(ruta);
      expect(harness.routeNativeElement?.parentElement?.querySelectorAll('h1').length).toBe(1);
    });
  }

  it('abre la página de cada trámite, y todos los enlaces de servicios existen', async () => {
    const harness = await RouterTestingHarness.create();
    const slugs = new Set([...TRAMITES.map((t) => t.slug), ...AREAS.flatMap((a) => a.items.flatMap((i) => i.slug ?? []))]);
    for (const slug of slugs) {
      await harness.navigateByUrl(`/servicios/${slug}`);
      expect(harness.routeNativeElement?.parentElement?.querySelector('h1')?.textContent).toContain('en Aguascalientes');
    }
  });

  it('abre cada artículo en su propia URL con su título', async () => {
    const harness = await RouterTestingHarness.create();
    for (const articulo of ARTICULOS) {
      await harness.navigateByUrl(`/blog/${articulo.slug}`);
      expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toBe(articulo.titulo);
      expect(document.title).toContain(articulo.titulo);
    }
  });
});
