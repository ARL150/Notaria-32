import { Component, computed, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappUrl } from '../../data/notaria.data';
import { PREGUNTAS, Tema } from '../../data/preguntas.data';
import { Cabecera } from '../cabecera/cabecera';
import { Icono } from '../icono/icono';

const sinAcentos = (texto: string) => texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

/** En el inicio muestra las destacadas; como página propia, todas, con búsqueda y temas. */
@Component({
  selector: 'app-faq',
  imports: [Cabecera, Icono, RouterLink],
  templateUrl: './faq.html',
  styleUrl: './faq.css',
})
export class Faq {
  readonly pagina = input<boolean | undefined>(false);

  protected readonly total = PREGUNTAS.length;
  protected readonly temas = [...new Set(PREGUNTAS.map((p) => p.tema))].sort((a, b) =>
    a === 'Generales' ? -1 : b === 'Generales' ? 1 : 0,
  );
  protected readonly whatsapp = whatsappUrl('Hola, tengo una duda sobre un trámite.');

  readonly busqueda = signal('');
  readonly tema = signal<Tema | null>(null);

  readonly visibles = computed(() => {
    if (!this.pagina()) return PREGUNTAS.filter((p) => p.destacada);
    const palabras = sinAcentos(this.busqueda()).split(/\s+/).filter(Boolean);
    const tema = this.tema();
    return PREGUNTAS.filter((p) => {
      const texto = sinAcentos(`${p.pregunta} ${p.respuesta} ${p.tema}`);
      return (!tema || p.tema === tema) && palabras.every((palabra) => texto.includes(palabra));
    });
  });

  protected limpiar(): void {
    this.busqueda.set('');
    this.tema.set(null);
  }
}
