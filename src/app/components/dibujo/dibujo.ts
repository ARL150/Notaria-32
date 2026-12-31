import { Component, computed, input } from '@angular/core';

/** Dibujos de línea, con el mismo trazo de pluma que el "32" de la portada. */
const DIBUJOS: Record<string, string[]> = {
  inmobiliario: ['M16 142 H184', 'M36 142 V74 L100 22 L164 74 V142', 'M82 142 V98 H118 V142', 'M130 46 V26 H146 V59'],
  personal: ['M50 14 H118 L150 46 V146 H50 Z', 'M118 14 V46 H150', 'M70 68 H128', 'M70 88 H112', 'M70 122 C80 98 88 136 98 116 C104 104 108 130 130 118'],
  mercantil: ['M16 142 H184', 'M42 142 V24 H112 V142', 'M112 62 H158 V142', 'M62 48 H92', 'M62 74 H92', 'M62 100 H92', 'M132 86 H140', 'M132 110 H140'],
  otros: ['M82 88 C92 70 70 62 74 42 C80 16 120 16 126 42 C130 62 108 70 118 88', 'M46 120 V106 Q46 88 64 88 H136 Q154 88 154 106 V120 Z', 'M38 144 H162'],
  testamento: ['M46 14 H114 L146 46 V104', 'M114 14 V46 H146', 'M46 14 V146 H104', 'M66 66 H122', 'M66 88 H106', 'M66 122 C74 104 82 132 92 116', 'M136 104 A20 20 0 1 1 135.9 104', 'M124 140 L118 158 L136 150 L154 158 L148 140'],
  poder: ['M66 50 A32 32 0 1 1 65.9 50', 'M66 72 A10 10 0 1 1 65.9 72', 'M98 82 H182', 'M150 82 V108', 'M174 82 V102'],
  hechos: ['M20 74 C52 24 124 24 156 74 C124 124 52 124 20 74 Z', 'M88 50 A24 24 0 1 1 87.9 50', 'M88 66 A8 8 0 1 1 87.9 66', 'M136 108 L172 146'],
  disolucion: ['M86 14 H40 V146 H86 L74 120 L94 96 L74 70 L94 44 Z', 'M116 14 H128 L160 46 V146 H116 L104 120 L124 96 L104 70 L124 44 Z', 'M54 46 H70', 'M54 72 H62', 'M136 84 H146', 'M136 110 H146'],
  verifica: ['M24 30 H176 V130 H24 Z', 'M66 54 A15 15 0 1 1 65.9 54', 'M44 108 C46 90 86 90 88 108', 'M108 60 H156', 'M108 80 H140', 'M114 106 L126 118 L150 94'],
  explica: ['M20 20 H124 V84 H62 L40 104 V84 H20 Z', 'M42 44 H102', 'M42 62 H82', 'M144 56 H180 V120 H164 V140 L142 120 H84 V104'],
  conserva: ['M24 20 H176 V56 H24 Z', 'M36 56 V142 H164 V56', 'M78 82 H122', 'M60 20 V8 H140 V20'],
  mensaje: ['M100 16 C144 16 172 42 172 76 C172 110 144 134 100 134 C88 134 78 132 68 128 L32 144 L42 112 C32 102 28 90 28 76 C28 42 56 16 100 16 Z', 'M68 76 H68.1', 'M100 76 H100.1', 'M132 76 H132.1'],
};

@Component({
  selector: 'app-dibujo',
  template: `
    <svg viewBox="0 0 200 160" aria-hidden="true">
      @for (trazo of trazos(); track trazo) {
        <path [attr.d]="trazo" pathLength="1" [style.animation-delay.ms]="$index * 160" />
      }
    </svg>
  `,
  styles: `
    :host { display: block; }
    svg { display: block; width: 100%; overflow: visible; }
    path { fill: none; stroke: currentColor; stroke-width: 6; stroke-linecap: round; stroke-linejoin: round; stroke-dasharray: 1; animation: trazo 0.9s var(--curva) backwards; }
    @keyframes trazo { from { stroke-dashoffset: 1; opacity: 0; } 10% { opacity: 1; } }
  `,
})
export class Dibujo {
  readonly nombre = input.required<string>();
  protected readonly trazos = computed(() => DIBUJOS[this.nombre()] ?? []);
}
