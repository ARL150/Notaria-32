import { Component, input, signal } from '@angular/core';
import { AlVer } from '../../core/al-ver';
import { NOTARIA } from '../../data/notaria.data';
import { Cabecera } from '../cabecera/cabecera';
import { Horarios } from '../horarios/horarios';
import { Icono } from '../icono/icono';
import { Pliegos } from '../pliegos/pliegos';

@Component({
  selector: 'app-ubicacion',
  imports: [AlVer, Cabecera, Horarios, Icono, Pliegos],
  templateUrl: './ubicacion.html',
  styleUrl: './ubicacion.css',
})
export class Ubicacion {
  readonly pagina = input<boolean | undefined>(false);
  protected readonly notaria = NOTARIA;
  protected readonly copiada = signal(false);

  protected async copiar(): Promise<void> {
    try {
      await navigator.clipboard.writeText(`Notaría Pública 32, ${NOTARIA.direccion}`);
      this.copiada.set(true);
      setTimeout(() => this.copiada.set(false), 2500);
    } catch {
      // Sin permiso para el portapapeles: la dirección sigue visible para copiarla a mano
    }
  }
}
