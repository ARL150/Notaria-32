import { afterNextRender, inject, Injectable, signal } from '@angular/core';
import { SwUpdate } from '@angular/service-worker';

interface EventoInstalar extends Event {
  prompt(): Promise<unknown>;
}

/** Instalación, conexión y actualizaciones de la aplicación. */
@Injectable({ providedIn: 'root' })
export class Pwa {
  private readonly actualizaciones = inject(SwUpdate, { optional: true });
  private evento?: EventoInstalar;

  readonly instalable = signal(false);
  readonly sinConexion = signal(false);
  readonly versionNueva = signal(false);
  /** Safari en iPhone no permite instalar con un botón: se muestran los pasos. */
  readonly pasosIphone = signal(false);

  constructor() {
    afterNextRender(() => this.escuchar());
  }

  private escuchar(): void {
    this.sinConexion.set(!navigator.onLine);
    this.pasosIphone.set(
      /iPhone|iPad|iPod/.test(navigator.userAgent) && !matchMedia('(display-mode: standalone)').matches,
    );
    addEventListener('beforeinstallprompt', (evento) => {
      evento.preventDefault();
      this.evento = evento as EventoInstalar;
      this.instalable.set(true);
    });
    addEventListener('appinstalled', () => this.instalable.set(false));
    addEventListener('online', () => this.sinConexion.set(false));
    addEventListener('offline', () => this.sinConexion.set(true));
    this.actualizaciones?.versionUpdates.subscribe((e) => {
      if (e.type === 'VERSION_READY') this.versionNueva.set(true);
    });
  }

  async instalar(): Promise<void> {
    await this.evento?.prompt();
    // El navegador solo permite usar cada evento una vez
    this.evento = undefined;
    this.instalable.set(false);
  }

  recargar(): void {
    location.reload();
  }
}
