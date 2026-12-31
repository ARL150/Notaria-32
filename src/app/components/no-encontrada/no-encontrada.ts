import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-no-encontrada',
  imports: [RouterLink],
  template: `
    <section class="seccion">
      <div class="contenedor">
        <h1 class="titulo">No encontramos esta página</h1>
        <p class="entrada">Es posible que el enlace haya cambiado o esté incompleto.</p>
        <a class="boton" routerLink="/">Ir al inicio</a>
      </div>
    </section>
  `,
  styles: `.boton { margin-top: 2rem; }`,
})
export class NoEncontrada {}
