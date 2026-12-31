import { Component, computed, ElementRef, inject, input, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Tinta } from '../../core/tinta';
import { whatsappUrl } from '../../data/notaria.data';
import { AREAS } from '../../data/servicios.data';
import { Cabecera } from '../cabecera/cabecera';
import { Dibujo } from '../dibujo/dibujo';
import { Pliegos } from '../pliegos/pliegos';
import { Icono } from '../icono/icono';
import { Proceso } from '../proceso/proceso';

/** En el inicio es un explorador por pestañas; como página propia, muestra completa el área indicada en la dirección (#mercantil). */
@Component({
  selector: 'app-servicios',
  imports: [Cabecera, Dibujo, Pliegos, Icono, Proceso, RouterLink, Tinta],
  templateUrl: './servicios.html',
  styleUrl: './servicios.css',
})
export class Servicios {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly pagina = input<boolean | undefined>(false);
  protected readonly areas = AREAS;
  private readonly fragmento = toSignal(inject(ActivatedRoute).fragment);
  protected readonly elegida = computed(() => (AREAS.find((a) => a.id === this.fragmento()) ?? AREAS[0]).id);
  protected readonly indice = signal(0);
  protected readonly actual = computed(() => AREAS[this.indice()]);

  protected consultar(tema: string): string {
    return whatsappUrl(`Hola, me gustaría recibir información sobre: ${tema}.`);
  }

  protected elegir(indice: number): void {
    this.indice.set(indice);
    this.pestana(indice)?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }

  /** Flechas, Inicio y Fin recorren las pestañas */
  protected teclado(evento: KeyboardEvent): void {
    const ultimo = AREAS.length - 1;
    const destino = {
      ArrowDown: this.indice() + 1,
      ArrowRight: this.indice() + 1,
      ArrowUp: this.indice() - 1,
      ArrowLeft: this.indice() - 1,
      Home: 0,
      End: ultimo,
    }[evento.key];
    if (destino === undefined) return;
    evento.preventDefault();
    const indice = destino > ultimo ? 0 : destino < 0 ? ultimo : destino;
    this.elegir(indice);
    this.pestana(indice)?.focus();
  }

  private pestana(indice: number): HTMLElement | null {
    return this.host.nativeElement.querySelector(`#pestana-${AREAS[indice].id}`);
  }
}
