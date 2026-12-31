import { ViewportScroller } from '@angular/common';
import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PanelAccesibilidad } from './components/accesibilidad/panel-accesibilidad';
import { Navbar } from './components/navbar/navbar';
import { Footer } from './components/footer/footer';
import { Asistente } from './components/asistente/asistente';
import { AvisoApp } from './components/aviso-app/aviso-app';
import { WhatsappButton } from './components/whatsapp-button/whatsapp-button';

@Component({
  selector: 'app-root',
  imports: [PanelAccesibilidad, RouterOutlet, Navbar, Footer, Asistente, AvisoApp, WhatsappButton],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  constructor() {
    // Deja libre la altura de la barra fija al saltar a una sección
    inject(ViewportScroller).setOffset([0, 112]);
  }

  /** Con <base href="/">, un enlace "#contenido" recargaría el inicio; por eso se mueve el foco a mano. */
  protected saltar(evento: Event, destino: HTMLElement): void {
    evento.preventDefault();
    destino.focus();
  }
}
