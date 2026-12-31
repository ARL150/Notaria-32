import { Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { whatsappUrl } from '../../data/notaria.data';
import { TRAMITES } from '../../data/tramites.data';
import { Dibujo } from '../dibujo/dibujo';
import { Icono } from '../icono/icono';

/** Lista de documentos por trámite para ir palomeando. No guarda ni envía nada por su cuenta. */
@Component({
  selector: 'app-documentos',
  imports: [Dibujo, Icono, RouterLink],
  templateUrl: './documentos.html',
  styleUrl: './documentos.css',
})
export class Documentos {
  protected readonly tramites = TRAMITES;
  protected readonly actual = signal(TRAMITES[0]);
  protected readonly listos = signal<ReadonlySet<string>>(new Set());

  protected readonly avance = computed(() => this.listos().size / this.actual().documentos.length);
  protected readonly whatsapp = computed(() => {
    const { nombre, documentos } = this.actual();
    const faltan = documentos.filter((d) => !this.listos().has(d));
    return whatsappUrl(
      `Hola, me interesa el trámite: ${nombre}. ` +
        (faltan.length ? `Tengo dudas sobre estos documentos: ${faltan.join('; ')}.` : 'Ya tengo listos los documentos y quiero agendar.'),
    );
  });

  protected elegir(slug: string): void {
    this.actual.set(TRAMITES.find((t) => t.slug === slug)!);
    this.listos.set(new Set());
  }

  protected marcar(documento: string): void {
    this.listos.update((previos) => {
      const nuevos = new Set(previos);
      if (!nuevos.delete(documento)) nuevos.add(documento);
      return nuevos;
    });
  }
}
