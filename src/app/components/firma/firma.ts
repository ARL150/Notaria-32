import { afterNextRender, Component, DestroyRef, ElementRef, inject } from '@angular/core';

/** Emblema N32: la pluma del logotipo escribe la línea y descubre las letras. Se inclina hacia el cursor. */
@Component({
  selector: 'app-firma',
  templateUrl: './firma.html',
  styleUrl: './firma.css',
})
export class Firma {
  constructor() {
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const alDestruir = inject(DestroyRef);
    afterNextRender(() => {
      const zona = host.closest('section');
      if (!zona || !matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
      const inclinar = (x: number, y: number) => {
        host.style.setProperty('--giro-y', `${x * 14}deg`);
        host.style.setProperty('--giro-x', `${y * -10}deg`);
      };
      const mover = (e: PointerEvent) => inclinar((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
      const soltar = () => inclinar(0, 0);
      zona.addEventListener('pointermove', mover, { passive: true });
      zona.addEventListener('pointerleave', soltar);
      alDestruir.onDestroy(() => {
        zona.removeEventListener('pointermove', mover);
        zona.removeEventListener('pointerleave', soltar);
      });
    });
  }
}
