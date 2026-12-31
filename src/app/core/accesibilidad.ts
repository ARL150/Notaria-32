import { afterNextRender, computed, DOCUMENT, inject, Injectable, signal } from '@angular/core';
import { NavigationStart, Router } from '@angular/router';

export type Ajuste = 'contraste' | 'quieto' | 'enlaces' | 'espacio';
const CLAVE = 'n32-accesibilidad';
const TEXTO_MAXIMO = 3;

/** Preferencias de lectura. Se guardan solo en el navegador de la persona y se aplican como atributos en <html>. */
@Injectable({ providedIn: 'root' })
export class Accesibilidad {
  private readonly documento = inject(DOCUMENT);

  readonly texto = signal(0);
  readonly activos = signal<ReadonlySet<Ajuste>>(new Set());
  readonly leyendo = signal(false);
  readonly puedeLeer = signal(false);
  readonly porcentaje = computed(() => 100 + this.texto() * 10);
  readonly maximo = TEXTO_MAXIMO;
  readonly modificado = computed(() => this.texto() > 0 || this.activos().size > 0);

  constructor() {
    const router = inject(Router);
    afterNextRender(() => {
      this.puedeLeer.set('speechSynthesis' in window);
      try {
        const { texto, activos } = JSON.parse(localStorage.getItem(CLAVE) ?? '{}');
        this.texto.set(Math.min(Math.max(Number(texto) || 0, 0), TEXTO_MAXIMO));
        this.activos.set(new Set(Array.isArray(activos) ? activos : []));
      } catch {
        // Sin almacenamiento o con datos dañados: se empieza con los valores normales
      }
      this.aplicar();
      router.events.subscribe((e) => e instanceof NavigationStart && this.callar());
    });
  }

  cambiarTexto(paso: 1 | -1): void {
    this.texto.update((t) => Math.min(Math.max(t + paso, 0), TEXTO_MAXIMO));
    this.guardar();
  }

  alternar(ajuste: Ajuste): void {
    this.activos.update((previos) => {
      const nuevos = new Set(previos);
      if (!nuevos.delete(ajuste)) nuevos.add(ajuste);
      return nuevos;
    });
    this.guardar();
  }

  restablecer(): void {
    this.texto.set(0);
    this.activos.set(new Set());
    this.callar();
    this.guardar();
  }

  /** Lee en voz alta el contenido, con la voz en español del dispositivo. */
  leer(): void {
    if (this.leyendo()) return this.callar();
    const contenido = this.documento.querySelector<HTMLElement>('main')?.innerText ?? '';
    // Por renglones: algunas voces se cortan con textos largos
    const partes = contenido.split('\n').map((p) => p.trim()).filter(Boolean);
    if (!partes.length) return;
    speechSynthesis.cancel();
    this.leyendo.set(true);
    partes.forEach((parte, i) => {
      const voz = new SpeechSynthesisUtterance(parte);
      voz.lang = 'es-MX';
      if (i === partes.length - 1) voz.onend = () => this.leyendo.set(false);
      speechSynthesis.speak(voz);
    });
  }

  private callar(): void {
    if (!this.leyendo()) return;
    speechSynthesis.cancel();
    this.leyendo.set(false);
  }

  private guardar(): void {
    this.aplicar();
    try {
      localStorage.setItem(CLAVE, JSON.stringify({ texto: this.texto(), activos: [...this.activos()] }));
    } catch {
      // Navegación privada: los cambios duran lo que dure la visita
    }
  }

  private aplicar(): void {
    const html = this.documento.documentElement;
    html.style.fontSize = this.texto() ? `${this.porcentaje()}%` : '';
    for (const ajuste of ['contraste', 'quieto', 'enlaces', 'espacio'] as const) {
      html.toggleAttribute(`data-${ajuste}`, this.activos().has(ajuste));
    }
  }
}
