import { RouterLink } from '@angular/router';
import { Component, computed, input, signal } from '@angular/core';
import { NOTARIA } from '../../data/notaria.data';
import { Tinta } from '../../core/tinta';
import { TRAMITES } from '../../data/tramites.data';
import { Cabecera } from '../cabecera/cabecera';
import { Horarios } from '../horarios/horarios';
import { Icono } from '../icono/icono';
import { Opiniones } from '../opiniones/opiniones';
import { Pagos } from '../pagos/pagos';
import { Pliegos } from '../pliegos/pliegos';
import { Ubicacion } from '../ubicacion/ubicacion';

@Component({
  selector: 'app-contacto-redes',
  imports: [RouterLink, Opiniones, Cabecera, Horarios, Icono, Pagos, Pliegos, Tinta, Ubicacion],
  templateUrl: './contacto-redes.html',
  styleUrl: './contacto-redes.css',
})
export class ContactoRedes {
  readonly pagina = input<boolean | undefined>(false);
  protected readonly notaria = NOTARIA;
  protected readonly tramites = TRAMITES;

  protected readonly nombreEscrito = signal('');
  protected readonly tema = signal('');
  protected readonly detalle = signal('');

  /** Mensaje que recibirá la notaría, tal como se ve en la vista previa */
  protected readonly texto = computed(() => {
    const nombre = this.nombreEscrito().trim();
    const detalle = this.detalle().trim();
    return [
      nombre ? `Hola, soy ${nombre}.` : 'Hola.',
      `Me gustaría recibir información sobre ${this.tema() ? `el trámite: ${this.tema()}` : 'los servicios de la notaría'}.`,
      detalle,
    ].filter(Boolean).join(' ');
  });
}
