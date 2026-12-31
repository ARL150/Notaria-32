import { Component } from '@angular/core';
import { whatsappUrl } from '../../data/notaria.data';
import { Icono } from '../icono/icono';

@Component({
  selector: 'app-whatsapp-button',
  imports: [Icono],
  templateUrl: './whatsapp-button.html',
  styleUrl: './whatsapp-button.css',
})
export class WhatsappButton {
  protected readonly whatsapp = whatsappUrl();
}
