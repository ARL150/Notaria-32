import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Tinta } from '../../core/tinta';
import { ARTICULOS } from '../../data/articulos.data';
import { Icono } from '../icono/icono';

/** Un artículo por tema, para el inicio */
const ELEGIDOS = ['por-que-es-importante-hacer-tu-testamento', 'poderes-notariales-que-son-y-para-que-sirven', 'importancia-de-las-escrituras-publicas'];

@Component({
  selector: 'app-lecturas',
  imports: [Icono, RouterLink, Tinta],
  template: `
    <section class="seccion seccion--alterna" aria-labelledby="titulo-lecturas">
      <div class="contenedor">
        <div class="encabezado">
          <h2 id="titulo-lecturas" class="titulo">Antes de firmar, infórmate</h2>
          <a class="enlace" routerLink="/blog">Ver todo el blog <app-icono nombre="flecha" /></a>
        </div>
        <ul>
          @for (a of articulos; track a.slug) {
            <li class="aparece">
              <a appTinta [routerLink]="['/blog', a.slug]"><h3>{{ a.titulo }}</h3><p>{{ a.resumen }}</p><app-icono nombre="flecha" /></a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .encabezado { display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 0.5rem 2rem; }
    ul { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-top: clamp(1.75rem, 4vw, 3rem); }
    li { display: grid; }
    li a { display: flex; flex-direction: column; min-height: 18rem; padding: 1.75rem; border-radius: 1.75rem; background: #fff; transition: color 0.3s, translate 0.5s var(--curva); }
    li a:focus-visible { border-radius: 1.75rem; }
    h3 { color: var(--acento-fuerte); font-size: clamp(1.375rem, 2.2vw, 1.75rem); font-weight: 700; line-height: 1.18; letter-spacing: -0.04em; text-wrap: balance; transition: color 0.3s; }
    p { margin-block: 0.875rem 1.5rem; color: var(--texto-2); transition: color 0.3s; }
    li app-icono { margin-top: auto; color: var(--acento); font-size: 1.75rem; transition: color 0.3s, transform 0.5s var(--curva); }
    li a:focus-visible, li a:focus-visible * { color: #fff; }
    @media (hover: hover) {
      li a:hover { translate: 0 -6px; }
      li a:hover, li a:hover * { color: #fff; }
      li a:hover app-icono { transform: translateX(0.75rem); }
    }
    @media (max-width: 56rem) { ul { grid-template-columns: 1fr; } li a { min-height: 0; } }
  `,
})
export class Lecturas {
  protected readonly articulos = ARTICULOS.filter((a) => ELEGIDOS.includes(a.slug));
}
