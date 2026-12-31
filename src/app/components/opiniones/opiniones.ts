import { Component } from '@angular/core';
import { AlVer } from '../../core/al-ver';
import { NOTARIA } from '../../data/notaria.data';
import { Icono } from '../icono/icono';

/** Invita a opinar en Google. Las estrellas son un adorno que responde al cursor: no muestran ni filtran calificaciones. */
@Component({
  selector: 'app-opiniones',
  imports: [AlVer, Icono],
  template: `
    <section class="seccion" aria-labelledby="titulo-opiniones">
      <div class="contenedor">
        <a [href]="notaria.opinionesUrl" target="_blank" rel="noopener noreferrer">
          <span class="texto">
            <strong id="titulo-opiniones" role="heading" aria-level="2">¿Cómo te fue con nosotros?</strong>
            <span>Cuéntalo en Google. Tu opinión nos ayuda a mejorar y orienta a quien busca una notaría.</span>
          </span>
          <span class="estrellas" appAlVer aria-hidden="true">
            @for (i of [0, 1, 2, 3, 4]; track i) {
              <svg viewBox="0 0 48 48" [style.--i]="i"><path d="M24 5 L29.9 17.4 L43.5 19.2 L33.5 28.6 L36 42 L24 35.4 L12 42 L14.5 28.6 L4.5 19.2 L18.1 17.4 Z" /></svg>
            }
          </span>
          <span class="boton">Dejar mi opinión <app-icono nombre="flecha" /></span>
        </a>
      </div>
    </section>
  `,
  styles: `
    a { display: grid; grid-template-columns: 1fr auto; align-items: center; gap: 1.75rem 3rem; padding: clamp(1.75rem, 4.5vw, 3.5rem); border-radius: 2rem; background: var(--celeste); transition: translate 0.5s var(--curva), box-shadow 0.5s; }
    a:focus-visible { border-radius: 2rem; }
    .texto { grid-row: 1 / 3; color: var(--texto-2); font-size: 1.125rem; }
    .texto > span { display: block; max-width: 32rem; }
    strong { display: block; margin-bottom: 1rem; color: var(--acento-fuerte); font-size: clamp(2.25rem, 5.4vw, 4rem); font-weight: 700; line-height: 1.04; letter-spacing: -0.055em; text-wrap: balance; }
    .estrellas { display: flex; justify-content: space-between; }
    svg { width: clamp(2.75rem, 5vw, 3.75rem); padding: 0.1875rem; overflow: visible; }
    path { fill: #fff; stroke: var(--acento); stroke-width: 2.5; stroke-linejoin: round; transform-origin: 50% 50%; transition: fill 0.25s, stroke 0.25s, transform 0.5s var(--curva); }
    .boton { justify-self: stretch; }
    .espera path { opacity: 0; }
    .visto path { animation: estrella 0.8s calc(var(--i) * 0.09s) var(--curva) backwards; }
    @keyframes estrella { from { opacity: 0; transform: scale(0) rotate(-110deg); } }
    @media (hover: hover) {
      a:hover { translate: 0 -6px; box-shadow: 0 32px 48px -32px rgba(0, 31, 63, 0.5); }
      /* Se encienden hasta donde está el cursor */
      svg:hover path, svg:has(~ svg:hover) path { fill: #ffc233; stroke: #d99a00; transform: scale(1.12) rotate(8deg); }
      a:hover .boton { background-size: 100% 101%; }
    }
    @media (max-width: 56rem) { a { grid-template-columns: 1fr; } .texto { grid-row: auto; } .estrellas { justify-content: start; gap: 0.25rem; } .boton { justify-self: start; } }
  `,
})
export class Opiniones {
  protected readonly notaria = NOTARIA;
}
