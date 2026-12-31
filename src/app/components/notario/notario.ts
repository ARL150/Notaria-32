import { Component, signal } from '@angular/core';
import { AlVer } from '../../core/al-ver';
import { Tinta } from '../../core/tinta';
import { NOTARIA } from '../../data/notaria.data';
import { Dibujo } from '../dibujo/dibujo';
import { Icono } from '../icono/icono';
import { Pliegos } from '../pliegos/pliegos';

@Component({
  selector: 'app-notario',
  imports: [AlVer, Dibujo, Icono, Pliegos, Tinta],
  templateUrl: './notario.html',
  styleUrl: './notario.css',
})
export class Notario {
  protected readonly notaria = NOTARIA;
  protected readonly cedulas = [
    { grado: 'Licenciatura', numero: '3540834' },
    { grado: 'Maestría', numero: '14452213' },
  ];
  protected readonly labor = [
    { titulo: 'Verifica', dibujo: 'verifica', texto: 'Comprueba la identidad de quienes firman y revisa los documentos.' },
    { titulo: 'Explica', dibujo: 'explica', texto: 'Te aclara el alcance y las consecuencias de lo que vas a firmar.' },
    { titulo: 'Da fe', dibujo: 'otros', texto: 'Otorga validez legal al acto, con imparcialidad entre las partes.' },
    { titulo: 'Conserva', dibujo: 'conserva', texto: 'Resguarda el original en el protocolo de la notaría.' },
  ];
  protected readonly copiada = signal('');

  /** Copia la cédula para pegarla en el buscador de la SEP */
  protected async copiar(numero: string): Promise<void> {
    try {
      await navigator.clipboard.writeText(numero);
      this.copiada.set(numero);
      setTimeout(() => this.copiada.set(''), 2500);
    } catch {
      // Sin permiso para el portapapeles: el número sigue a la vista
    }
  }
}
