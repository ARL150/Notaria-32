import { NgTemplateOutlet } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Tinta } from '../../core/tinta';
import { DESTACADOS } from '../../data/destacados.data';
import { whatsappUrl } from '../../data/notaria.data';
import { Dibujo } from '../dibujo/dibujo';
import { Icono } from '../icono/icono';
import { Pliegos } from '../pliegos/pliegos';

@Component({
  selector: 'app-destacados',
  imports: [Dibujo, Icono, NgTemplateOutlet, Pliegos, RouterLink, Tinta],
  templateUrl: './destacados.html',
  styleUrl: './destacados.css',
})
export class Destacados {
  protected readonly tramites = DESTACADOS.map((d) => ({
    ...d,
    whatsapp: whatsappUrl(d.dibujo === 'mensaje' ? undefined : `Hola, me gustaría recibir información sobre: ${d.nombre}.`),
  }));
}
