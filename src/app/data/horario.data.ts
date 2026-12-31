/** Turnos en minutos desde medianoche, por día de la semana (0 = domingo). */
type Turno = readonly [abre: number, cierra: number];

const ENTRE_SEMANA: Turno[] = [[9 * 60, 14 * 60 + 30], [17 * 60, 20 * 60]];
const SABADO: Turno[] = [[9 * 60, 14 * 60]];
const TURNOS: Turno[][] = [[], ENTRE_SEMANA, ENTRE_SEMANA, ENTRE_SEMANA, ENTRE_SEMANA, ENTRE_SEMANA, SABADO];

const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
const DIAS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const HORARIO = [
  { dias: 'Lunes a viernes', horas: ['9 a.m. a 2:30 p.m.', '5 a 8 p.m.'] },
  { dias: 'Sábado', horas: ['9 a.m. a 2 p.m.'] },
  { dias: 'Domingo', horas: ['Cerrado'] },
];

export interface EstadoHorario {
  abierto: boolean;
  detalle: string;
}

function hora(minutos: number): string {
  const h = Math.floor(minutos / 60);
  const m = minutos % 60;
  return `${h % 12 || 12}${m ? ':' + String(m).padStart(2, '0') : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
}

/** Día de la semana y minuto del día en Aguascalientes. */
export function momento(ahora: Date): { dia: number; minuto: number } {
  const partes = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Mexico_City',
    weekday: 'short',
    hour: 'numeric',
    minute: 'numeric',
    hourCycle: 'h23',
  }).formatToParts(ahora);
  const parte = (tipo: string) => partes.find((p) => p.type === tipo)?.value ?? '';
  return { dia: DIAS_EN.indexOf(parte('weekday')), minuto: Number(parte('hour')) * 60 + Number(parte('minute')) };
}

/** Estado según el horario regular, siempre con la hora de Aguascalientes. No contempla días festivos. */
export function estadoHorario(ahora: Date): EstadoHorario {
  const { dia, minuto } = momento(ahora);

  const actual = TURNOS[dia].find(([abre, cierra]) => minuto >= abre && minuto < cierra);
  if (actual) return { abierto: true, detalle: `Cierra a las ${hora(actual[1])}` };

  const siguiente = TURNOS[dia].find(([abre]) => abre > minuto);
  if (siguiente) return { abierto: false, detalle: `Abre hoy a las ${hora(siguiente[0])}` };

  let salto = 1;
  while (!TURNOS[(dia + salto) % 7].length) salto++;
  const proximo = (dia + salto) % 7;
  return {
    abierto: false,
    detalle: `Abre ${salto === 1 ? 'mañana' : 'el ' + DIAS[proximo]} a las ${hora(TURNOS[proximo][0][0])}`,
  };
}
