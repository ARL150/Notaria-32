import { afterNextRender, afterRenderEffect, Component, DOCUMENT, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { IsActiveMatchOptions, RouterLink, RouterLinkActive } from '@angular/router';
import { Pwa } from '../../core/pwa';
import { NOTARIA, whatsappUrl } from '../../data/notaria.data';
import { AREAS } from '../../data/servicios.data';
import { TRAMITES } from '../../data/tramites.data';
import { Dibujo } from '../dibujo/dibujo';
import { Pliegos } from '../pliegos/pliegos';
import { Horarios } from '../horarios/horarios';
import { Icono } from '../icono/icono';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, Dibujo, Pliegos, Horarios, Icono],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  host: { '(document:keydown.escape)': 'cerrarConTeclado()' },
})
export class Navbar {
  private readonly documento = inject(DOCUMENT);
  private readonly boton = viewChild.required<ElementRef<HTMLButtonElement>>('boton');

  protected readonly pwa = inject(Pwa);
  protected readonly notaria = NOTARIA;
  protected readonly whatsapp = whatsappUrl();
  protected readonly enlaces = [
    { ruta: '/', texto: 'Inicio' },
    { ruta: '/servicios', texto: 'Servicios' },
    { ruta: '/nosotros', texto: 'Nosotros' },
    { ruta: '/preguntas', texto: 'Preguntas' },
    { ruta: '/blog', texto: 'Blog' },
    { ruta: '/contacto', texto: 'Contacto' },
    { ruta: '/ubicacion', texto: 'Ubicación' },
  ];
  /** Inicio se marca solo en la portada, aunque la dirección traiga parámetros (?fbclid=…) */
  protected readonly soloInicio: IsActiveMatchOptions = { paths: 'exact', queryParams: 'ignored', fragment: 'ignored', matrixParams: 'ignored' };
  protected readonly areas = AREAS.map((area) => ({
    id: area.id,
    nombre: area.categoria,
    tramites: TRAMITES.filter((t) => t.area === area.id),
  }));
  /** Submenú de trámites en escritorio */
  protected readonly tramites = signal(false);
  /** Áreas de servicio dentro del menú de celular */
  protected readonly desplegado = signal(false);
  readonly abierto = signal(false);

  constructor() {
    afterRenderEffect(() => this.bloquearFondo(this.abierto()));

    // Si se agranda la ventana con el menú abierto, se cierra
    const alDestruir = inject(DestroyRef);
    afterNextRender(() => {
      const escritorio = matchMedia('(min-width: 68.01rem)');
      const alCambiar = () => this.cerrar();
      escritorio.addEventListener('change', alCambiar);
      alDestruir.onDestroy(() => {
        escritorio.removeEventListener('change', alCambiar);
        this.bloquearFondo(false);
      });
    });
  }

  alternar(): void {
    if (this.abierto()) this.cerrar();
    else this.abierto.set(true);
  }

  cerrar(): void {
    this.abierto.set(false);
    this.desplegado.set(false);
  }

  protected alSalir(evento: FocusEvent): void {
    const grupo = evento.currentTarget as HTMLElement;
    if (!grupo.contains(evento.relatedTarget as Node | null) && !grupo.matches(':hover')) this.tramites.set(false);
  }

  protected cerrarConTeclado(): void {
    this.tramites.set(false);
    if (!this.abierto()) return;
    this.cerrar();
    this.boton().nativeElement.focus();
  }

  /** Con el menú abierto, el resto de la página no se desplaza ni recibe el foco. */
  private bloquearFondo(bloquear: boolean): void {
    this.documento.documentElement.style.overflow = bloquear ? 'hidden' : '';
    this.documento
      .querySelectorAll<HTMLElement>('main, app-footer, app-whatsapp-button, app-asistente, app-accesibilidad, .saltar')
      .forEach((elemento) => (elemento.inert = bloquear));
  }
}
