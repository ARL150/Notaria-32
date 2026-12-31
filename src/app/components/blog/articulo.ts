import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Articulo } from '../../data/articulos.data';
import { TRAMITES } from '../../data/tramites.data';
import { whatsappUrl } from '../../data/notaria.data';
import { Icono } from '../icono/icono';

@Component({
  selector: 'app-articulo',
  imports: [RouterLink, Icono],
  templateUrl: './articulo.html',
  styleUrl: './articulo.css',
})
export class ArticuloBlog {
  readonly articulo = input<Articulo>();
  /** Página del trámite relacionado con el artículo */
  protected readonly tramite = computed(() => {
    const slug = this.articulo()?.slug ?? '';
    const destino = /testament|herencia/.test(slug) ? 'testamentos'
      : slug.includes('poder') ? 'poderes-notariales'
      : slug.includes('certificar') ? 'certificacion-de-documentos'
      : slug.includes('actas') ? 'fe-de-hechos'
      : 'compraventa-de-inmuebles';
    return TRAMITES.find((t) => t.slug === destino)!;
  });
  protected readonly whatsapp = computed(() =>
    whatsappUrl(`Hola, leí "${this.articulo()?.titulo}" y tengo una duda.`),
  );
}
