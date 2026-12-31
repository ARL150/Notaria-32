import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { ChatPanel } from './chat-panel';
import { Icono } from '../icono/icono';

/** Botón flotante del asistente. El panel solo se descarga cuando se abre. */
@Component({
  selector: 'app-asistente',
  imports: [ChatPanel, Icono],
  host: { '(document:keydown.escape)': 'abierto() && cerrar()' },
  template: `
    <button #boton type="button" class="abrir" (click)="abierto.set(!abierto())" [attr.aria-expanded]="abierto()"
      [attr.aria-label]="abierto() ? 'Cerrar asistente' : 'Abrir asistente de preguntas'">
      <app-icono [nombre]="abierto() ? 'abajo' : 'chat'" />
    </button>
    @defer (when abierto()) {
      <app-chat-panel [hidden]="!abierto()" (cerrar)="cerrar()" />
    }
  `,
  styles: `
    .abrir { position: fixed; right: 1.25rem; bottom: calc(5.5rem + env(safe-area-inset-bottom)); z-index: 40; display: grid; place-items: center; width: 3.5rem; height: 3.5rem; padding: 0; border: 0; border-radius: 50%; background: var(--acento); color: #fff; font-size: 1.5rem; cursor: pointer; transition: background-color 0.2s; }
    .abrir:hover { background: var(--acento-fuerte); }
    .abrir:focus-visible { border-radius: 50%; }
    @media (max-width: 36rem) { .abrir { right: 1rem; bottom: calc(4.75rem + env(safe-area-inset-bottom)); width: 3rem; height: 3rem; font-size: 1.375rem; } }
  `,
})
export class Asistente {
  private readonly boton = viewChild.required<ElementRef<HTMLButtonElement>>('boton');
  readonly abierto = signal(false);

  protected cerrar(): void {
    this.abierto.set(false);
    this.boton().nativeElement.focus();
  }
}
