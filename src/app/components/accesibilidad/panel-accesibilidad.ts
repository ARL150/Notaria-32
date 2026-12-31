import { Component, inject } from '@angular/core';
import { Accesibilidad, Ajuste } from '../../core/accesibilidad';
import { Icono } from '../icono/icono';

@Component({
  selector: 'app-accesibilidad',
  imports: [Icono],
  templateUrl: './panel-accesibilidad.html',
  styleUrl: './panel-accesibilidad.css',
})
export class PanelAccesibilidad {
  protected readonly a11y = inject(Accesibilidad);
  protected readonly ajustes: { id: Ajuste; texto: string }[] = [
    { id: 'contraste', texto: 'Más contraste' },
    { id: 'quieto', texto: 'Pausar animaciones' },
    { id: 'enlaces', texto: 'Subrayar enlaces' },
    { id: 'espacio', texto: 'Más espacio entre letras' },
  ];
}
