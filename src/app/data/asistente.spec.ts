import { responder } from './asistente';

describe('Asistente', () => {
  const casos: [string, RegExp][] = [
    ['¿a qué hora abren?', /Abre hoy a las 9 a\.m\./],
    ['donde estan ubicados', /Plaza Kristal/],
    ['cuanto cuesta un testamento', /valor de la operación/],
    ['cuanto dura un poder', /cinco años/],
    ['puedo hacer testamento sin testigos', /opcionales/],
    ['quiero vender mi casa', /escrituras previas/],
    ['mi papá murió y no dejó testamento', /intestamentaria/],
    ['quiero cancelar un poder', /revocación/],
    ['cuanto tarda', /3 y 10 días/],
    ['quiero abrir una empresa', /socios/],
  ];
  const lunes8am = new Date('2027-01-04T08:00:00-06:00');
  for (const [pregunta, esperado] of casos) {
    it(pregunta, () => expect(responder(pregunta, lunes8am).texto).toMatch(esperado));
  }

  it('si no sabe, ofrece enviar la pregunta por WhatsApp', () => {
    const r = responder('receta de pastel');
    expect(r.enlace?.url).toContain('wa.me');
    expect(decodeURIComponent(r.enlace!.url)).toContain('receta de pastel');
  });

  it('pide el tipo de trámite y luego lista los documentos', () => {
    const areas = responder('Qué documentos necesito').opciones!;
    expect(responder(areas[0]).lista).toContain('Escritura de la propiedad');
  });
});
