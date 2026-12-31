import { Directive, ElementRef, inject } from '@angular/core';

/** Al señalar el elemento, la tinta lo llena desde el cursor y sus dibujos se trazan de nuevo. */
@Directive({ selector: '[appTinta]', host: { class: 'con-tinta', '(pointerenter)': 'entrar($event)', '(pointerleave)': 'ubicar($event)' } })
export class Tinta {
  private readonly elemento = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected entrar(evento: PointerEvent): void {
    this.ubicar(evento);
    if (evento.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.elemento.querySelectorAll('app-dibujo path').forEach((trazo, i) =>
      trazo.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: 650,
        delay: i * 90,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'backwards',
      }),
    );
  }

  protected ubicar({ clientX, clientY }: PointerEvent): void {
    const { left, top } = this.elemento.getBoundingClientRect();
    this.elemento.style.setProperty('--mx', `${clientX - left}px`);
    this.elemento.style.setProperty('--my', `${clientY - top}px`);
  }
}
