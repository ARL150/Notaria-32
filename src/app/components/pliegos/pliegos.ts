import { Component } from '@angular/core';

/** Fondo de las zonas en azul marino: hojas de luz superpuestas que se deslizan despacio, como pliegos de un expediente. */
@Component({
  selector: 'app-pliegos',
  template: `<i></i><i></i><i></i><i></i>`,
  host: { 'aria-hidden': 'true' },
  styles: `
    :host { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
    i { position: absolute; top: -10%; bottom: -10%; left: 38%; width: 46%; background: linear-gradient(90deg, rgba(20, 98, 176, 0.5), rgba(10, 60, 112, 0.18) 45%, transparent 85%); transform: translateX(var(--x, 0)) skewX(-20deg); animation: deslizar 16s ease-in-out infinite alternate; }
    i:nth-child(2) { left: 56%; animation-duration: 21s; animation-delay: -7s; }
    i:nth-child(3) { left: 72%; animation-duration: 18s; animation-delay: -11s; }
    i:nth-child(4) { left: 88%; animation-duration: 24s; animation-delay: -3s; }
    @keyframes deslizar { from { transform: translateX(-9%) skewX(-20deg); } to { transform: translateX(9%) skewX(-20deg); } }
    @media (max-width: 52rem) {
      i { left: 10%; width: 80%; }
      i:nth-child(2) { left: 42%; }
      i:nth-child(3) { left: 70%; }
      i:nth-child(4) { display: none; }
    }
  `,
})
export class Pliegos {}
