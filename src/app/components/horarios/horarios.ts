import { afterNextRender, booleanAttribute, Component, computed, DestroyRef, inject, input, signal } from '@angular/core';
import { EstadoHorario, estadoHorario, HORARIO, momento } from '../../data/horario.data';

@Component({
  selector: 'app-horarios',
  templateUrl: './horarios.html',
  styleUrl: './horarios.css',
})
export class Horarios {
  /** Solo el estado actual, sin la tabla de horas */
  readonly compacto = input(false, { transform: booleanAttribute });
  protected readonly horario = HORARIO;
  protected readonly estado = signal<EstadoHorario | null>(null);

  /** Hoy: posición en la semana (lunes = 0) y fila de la tabla */
  protected readonly dia = signal(-1);
  protected readonly hoy = computed(() => (this.dia() < 0 ? -1 : Math.max(0, this.dia() - 4)));
  protected readonly semana = ['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((letra, i) => ({ letra, cerrado: i === 6 }));

  constructor() {
    // Solo en el navegador: el HTML se genera al compilar y no debe guardar el estado de ese momento
    let reloj: ReturnType<typeof setInterval>;
    afterNextRender(() => {
      this.actualizar();
      reloj = setInterval(() => this.actualizar(), 60_000);
    });
    inject(DestroyRef).onDestroy(() => clearInterval(reloj));
  }

  private actualizar(): void {
    const ahora = new Date();
    this.estado.set(estadoHorario(ahora));
    this.dia.set((momento(ahora).dia + 6) % 7);
  }
}
