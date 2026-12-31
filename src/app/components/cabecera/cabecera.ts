import { Component, input } from '@angular/core';
import { Pliegos } from '../pliegos/pliegos';

/** Portada de las páginas interiores. Lo que va adentro aparece bajo el texto. */
@Component({
  selector: 'app-cabecera',
  imports: [Pliegos],
  template: `
    <header class="oscuro">
      <app-pliegos />
      <div class="contenedor">
        <h1>{{ titulo() }}</h1>
        <p>{{ texto() }}</p>
        <ng-content />
      </div>
    </header>
  `,
  styles: `
    header { position: relative; overflow: clip; padding-block: calc(var(--alto-barra) + clamp(3rem, 7vw, 6rem)) clamp(3.5rem, 7vw, 5.5rem); }
    .contenedor { position: relative; }
    .contenedor > * { animation: subir 0.9s 0.2s var(--curva) backwards; }
    h1 { max-width: 14ch; font-size: clamp(2.75rem, 7.5vw, 5.75rem); font-weight: 700; line-height: 1.02; letter-spacing: -0.05em; text-wrap: balance; animation-delay: 0s; }
    p { margin-top: 1.5rem; max-width: 36rem; color: var(--texto-2); font-size: clamp(1.0625rem, 1.6vw, 1.25rem); text-wrap: pretty; animation-delay: 0.1s; }
    @keyframes subir { from { opacity: 0; transform: translateY(2.5rem); } }
  `,
})
export class Cabecera {
  readonly titulo = input.required<string>();
  readonly texto = input.required<string>();
}
