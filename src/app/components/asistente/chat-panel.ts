import { afterNextRender, afterRenderEffect, Component, DestroyRef, ElementRef, inject, output, signal, viewChild } from '@angular/core';
import { BIENVENIDA, responder, Respuesta } from '../../data/asistente';
import { Icono } from '../icono/icono';

interface Mensaje extends Respuesta {
  propio?: boolean;
}

@Component({
  selector: 'app-chat-panel',
  imports: [Icono],
  templateUrl: './chat-panel.html',
  styleUrl: './chat-panel.css',
  host: { role: 'dialog', 'aria-label': 'Asistente de la Notaría 32' },
})
export class ChatPanel {
  readonly cerrar = output<void>();

  private readonly campo = viewChild.required<ElementRef<HTMLInputElement>>('campo');
  private readonly historial = viewChild.required<ElementRef<HTMLElement>>('historial');
  private espera?: ReturnType<typeof setTimeout>;

  readonly mensajes = signal<Mensaje[]>([BIENVENIDA]);
  readonly escribiendo = signal(false);

  constructor() {
    // En celular no se abre el teclado de golpe: taparía las opciones
    afterNextRender(() => {
      if (matchMedia('(pointer: fine)').matches) this.campo().nativeElement.focus();
    });
    // El mensaje nuevo queda a la vista
    afterRenderEffect(() => {
      this.mensajes();
      this.escribiendo();
      const caja = this.historial().nativeElement;
      caja.scrollTop = caja.scrollHeight;
    });
    inject(DestroyRef).onDestroy(() => clearTimeout(this.espera));
  }

  enviar(texto: string): void {
    texto = texto.trim();
    if (!texto || this.escribiendo()) return;
    this.campo().nativeElement.value = '';
    // La opción pulsada desaparece: el foco no debe perderse
    (matchMedia('(pointer: fine)').matches ? this.campo() : this.historial()).nativeElement.focus();
    this.mensajes.update((m) => [...m, { texto, propio: true }]);
    this.escribiendo.set(true);
    this.espera = setTimeout(() => {
      this.escribiendo.set(false);
      this.mensajes.update((m) => [...m, responder(texto)]);
    }, 500);
  }
}
