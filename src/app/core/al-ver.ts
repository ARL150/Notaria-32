import { afterNextRender, DestroyRef, Directive, ElementRef, inject, signal } from '@angular/core';

/**
 * Lanza una animación una sola vez, cuando el elemento aparece en pantalla.
 * Pone la clase `espera` y luego `visto`. Sin JavaScript no hay clases y el contenido se ve completo.
 */
@Directive({ selector: '[appAlVer]', host: { '[class.espera]': "estado() === 'espera'", '[class.visto]': "estado() === 'visto'" } })
export class AlVer {
  protected readonly estado = signal<'' | 'espera' | 'visto'>('');

  constructor() {
    const elemento = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const alDestruir = inject(DestroyRef);
    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      this.estado.set('espera');
      const observador = new IntersectionObserver(
        ([entrada]) => {
          if (!entrada.isIntersecting) return;
          this.estado.set('visto');
          observador.disconnect();
        },
        { rootMargin: '0px 0px -12% 0px' },
      );
      observador.observe(elemento);
      alDestruir.onDestroy(() => observador.disconnect());
    });
  }
}
