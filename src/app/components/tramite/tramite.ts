import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappUrl } from '../../data/notaria.data';
import { AREAS } from '../../data/servicios.data';
import { Tramite, TRAMITES } from '../../data/tramites.data';
import { Dibujo } from '../dibujo/dibujo';
import { Pliegos } from '../pliegos/pliegos';
import { Icono } from '../icono/icono';
import { Proceso } from '../proceso/proceso';

@Component({
  selector: 'app-tramite',
  imports: [Dibujo, Pliegos, Icono, Proceso, RouterLink],
  templateUrl: './tramite.html',
  styleUrl: './tramite.css',
})
export class TramiteDetalle {
  readonly tramite = input<Tramite>();

  protected readonly area = computed(() => AREAS.find((a) => a.id === this.tramite()?.area));
  protected readonly otros = computed(() => TRAMITES.filter((t) => t !== this.tramite()));
  protected readonly whatsapp = computed(() =>
    whatsappUrl(`Hola, me gustaría recibir información sobre: ${this.tramite()?.nombre}.`),
  );
}
