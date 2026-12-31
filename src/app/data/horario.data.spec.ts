import { estadoHorario } from './horario.data';

/* El 4 de enero de 2027 es lunes. Aguascalientes está en UTC-6. */
const estado = (fecha: string) => estadoHorario(new Date(`${fecha}:00-06:00`));

describe('estadoHorario', () => {
  const casos: [string, boolean, string][] = [
    ['2027-01-04T08:59', false, 'Abre hoy a las 9 a.m.'],
    ['2027-01-04T09:00', true, 'Cierra a las 2:30 p.m.'],
    ['2027-01-04T14:30', false, 'Abre hoy a las 5 p.m.'],
    ['2027-01-04T19:59', true, 'Cierra a las 8 p.m.'],
    ['2027-01-04T20:00', false, 'Abre mañana a las 9 a.m.'],
    ['2027-01-09T10:00', true, 'Cierra a las 2 p.m.'],
    ['2027-01-09T14:00', false, 'Abre el lunes a las 9 a.m.'],
    ['2027-01-10T00:00', false, 'Abre mañana a las 9 a.m.'],
  ];
  for (const [fecha, abierto, detalle] of casos) {
    it(`${fecha}: ${detalle}`, () => expect(estado(fecha)).toEqual({ abierto, detalle }));
  }
});
