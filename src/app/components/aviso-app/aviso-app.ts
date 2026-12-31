import { Component, inject } from '@angular/core';
import { Pwa } from '../../core/pwa';

@Component({
  selector: 'app-aviso-app',
  template: `
    <div role="status">
      @if (pwa.sinConexion()) {
        <p>Sin conexión. Puedes seguir consultando la página.</p>
      } @else if (pwa.versionNueva()) {
        <p>Hay una versión nueva del sitio.</p>
        <button type="button" (click)="pwa.recargar()">Actualizar</button>
      }
    </div>
  `,
  styles: `
    div { position: fixed; left: 1.25rem; bottom: calc(1.25rem + env(safe-area-inset-bottom)); z-index: 45; max-width: calc(100vw - 6.75rem); display: flex; align-items: center; gap: 1rem; border-radius: var(--radio); background: var(--marino); color: #fff; font-size: 0.9375rem; line-height: 1.4; }
    p { padding: 0.875rem 1.25rem; }
    button { min-height: 2.75rem; margin-right: 0.5rem; padding-inline: 1rem; border: 0; border-radius: 999px; background: #fff; color: var(--marino); font-weight: 600; cursor: pointer; }
  `,
})
export class AvisoApp {
  protected readonly pwa = inject(Pwa);
}
