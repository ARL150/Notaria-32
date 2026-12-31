import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Pwa } from '../../core/pwa';
import { NOTARIA, whatsappUrl } from '../../data/notaria.data';
import { TRAMITES } from '../../data/tramites.data';
import { Pliegos } from '../pliegos/pliegos';
import { Horarios } from '../horarios/horarios';
import { Icono } from '../icono/icono';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, Pliegos, Horarios, Icono],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly pwa = inject(Pwa);
  protected readonly notaria = NOTARIA;
  protected readonly tramites = TRAMITES;
  protected readonly whatsapp = whatsappUrl();

  protected subir(): void {
    const suave = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    scrollTo({ top: 0, behavior: suave ? 'smooth' : 'instant' });
  }
}
