import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NOTARIA, whatsappUrl } from '../../data/notaria.data';
import { Firma } from '../firma/firma';
import { AlVer } from '../../core/al-ver';
import { Pliegos } from '../pliegos/pliegos';
import { Horarios } from '../horarios/horarios';
import { Icono } from '../icono/icono';

const partir = (frase: string, fuerte: boolean) => frase.split(' ').map((texto) => ({ texto, fuerte }));

@Component({
  selector: 'app-inicio',
  imports: [AlVer, RouterLink, Firma, Pliegos, Horarios, Icono],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  /** La primera se repite al final para que el giro no tenga corte */
  protected readonly rodillo = ['Testamentos', 'Poderes notariales', 'Compraventas', 'Actas constitutivas', 'Fe de hechos', 'Testamentos'];
  /** Palabra por palabra: se entintan conforme se baja por la página */
  protected readonly palabras = [
    ...partir('En la Notaría Pública 32, ofrecemos asesoría profesional en cada uno de nuestros servicios, garantizando', false),
    ...partir('honestidad, imparcialidad y un estricto cumplimiento de la legalidad.', true),
  ];
  protected readonly notaria = NOTARIA;
  protected readonly whatsapp = whatsappUrl();
}
