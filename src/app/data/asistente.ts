import { HORARIO, estadoHorario } from './horario.data';
import { NOTARIA, whatsappUrl } from './notaria.data';
import { PREGUNTAS } from './preguntas.data';
import { AREAS } from './servicios.data';

export interface Respuesta {
  texto: string;
  lista?: string[];
  enlace?: { texto: string; url: string };
  opciones?: string[];
}

export const MENU = ['Horario', 'Cómo llegar', 'Qué documentos necesito', 'Costos', 'Hablar con una persona'];

export const BIENVENIDA: Respuesta = {
  texto: 'Hola. Soy el asistente automático de la Notaría 32 y respondo dudas comunes. ¿Qué necesitas?',
  opciones: MENU,
};

const normalizar = (texto: string) =>
  texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9ñ\s]/g, ' ').trim();

const VACIAS = new Set(
  'a al algo ante como con cual cuales cuando de del desde donde el ella en entre es esta este esto hacer hago hay la las lo los me mi mis necesito no o para pero por porque puedo que quien quiero se si sin sobre son su sus tengo tiene tramite tramites tu un una unas uno unos y ya'.split(' '),
);

/** Palabras de uso diario y su equivalente en las preguntas */
const SINONIMOS: Record<string, string> = {
  casa: 'compraventa', terreno: 'compraventa', departamento: 'compraventa', depa: 'compraventa', comprar: 'compraventa', vender: 'compraventa',
  escritura: 'escriturar', escrituras: 'escriturar',
  heredar: 'testamento', herencia: 'intestamentaria', murio: 'intestamentaria', fallecio: 'intestamentaria', intestado: 'intestamentaria',
  modificar: 'cambiar', actualizar: 'cambiar', revocar: 'cancelar', quitar: 'cancelar',
  empresa: 'sociedad', negocio: 'sociedad', tiempo: 'tarda', demora: 'tarda', dias: 'tarda', vigencia: 'dura', vence: 'dura',
  pagar: 'pago', tarjeta: 'pago',
};

const palabras = (texto: string) =>
  normalizar(texto).split(/\s+/).filter((p) => p.length > 2 && !VACIAS.has(p)).map((p) => SINONIMOS[p] ?? p);
const raiz = (palabra: string) => palabra.slice(0, 6);

/** Respuesta a partir de la información del sitio. No usa servicios externos ni guarda lo que se escribe. */
export function responder(texto: string, ahora = new Date()): Respuesta {
  const t = normalizar(texto);

  const exacta = PREGUNTAS.find((p) => p.pregunta === texto);
  if (exacta) return { texto: exacta.respuesta, opciones: MENU };

  const area = AREAS.find((a) => a.categoria === texto);
  if (area) {
    return {
      texto: `Para ${area.categoria.toLowerCase()}, conviene tener a la mano:`,
      lista: area.documentos,
      enlace: { texto: 'Confirmar mi caso por WhatsApp', url: whatsappUrl(`Hola, quiero confirmar los documentos para: ${area.categoria}.`) },
      opciones: MENU,
    };
  }
  if (/\b(horarios?|hora|abren|abierto|cierran|cerrado|atienden|sabados?|domingos?)\b/.test(t)) {
    const estado = estadoHorario(ahora);
    return {
      texto: `${estado.abierto ? 'Estamos en horario de atención' : 'Ahora está cerrado'}. ${estado.detalle.replace(/\.$/, '')}.`,
      lista: HORARIO.map((h) => `${h.dias}: ${h.horas.join(' y ')}`),
      opciones: MENU,
    };
  }
  if (/\b(ubicacion|ubicados?|direccion|donde estan|donde queda|llegar|mapa)\b/.test(t)) {
    return { texto: NOTARIA.direccion, enlace: { texto: 'Abrir en el mapa', url: NOTARIA.comoLlegarUrl }, opciones: MENU };
  }
  if (/\b(persona|humano|asesor|whatsapp|telefono|llamar|contacto|cita)\b/.test(t)) {
    return {
      texto: `Escríbenos por WhatsApp o llámanos al ${NOTARIA.telefono}.`,
      enlace: { texto: 'Abrir WhatsApp', url: whatsappUrl('Hola, me gustaría recibir información.') },
      opciones: MENU,
    };
  }
  if (/\b(costos?|cuestan?|cuanto cobran|cobran|precios?|vale|tarifas?|honorarios)\b/.test(t)) {
    return {
      texto: PREGUNTAS.find((p) => p.pregunta.includes('cuesta'))!.respuesta,
      enlace: { texto: 'Pedir orientación sobre el costo', url: whatsappUrl('Hola, me gustaría conocer el costo de un trámite: ') },
      opciones: MENU,
    };
  }
  if (t === 'que documentos necesito' || /^(documentos|requisitos|papeles)$/.test(t)) {
    return { texto: '¿Para qué tipo de trámite?', opciones: AREAS.map((a) => a.categoria) };
  }

  const buscadas = [...new Set(palabras(texto).map(raiz))];
  const puntuadas = PREGUNTAS.map((p) => {
    const enPregunta = new Set(palabras(p.pregunta).map(raiz));
    const enRespuesta = new Set(palabras(p.respuesta).map(raiz));
    const puntos = buscadas.reduce((suma, b) => suma + (enPregunta.has(b) ? 3 : enRespuesta.has(b) ? 1 : 0), 0);
    return { p, puntos };
  }).sort((a, b) => b.puntos - a.puntos);

  const [mejor, ...otras] = puntuadas;
  if (mejor.puntos >= 3) {
    const relacionadas = otras.filter((o) => o.puntos >= 3).slice(0, 2).map((o) => o.p.pregunta);
    return { texto: mejor.p.respuesta, opciones: [...relacionadas, 'Hablar con una persona'] };
  }
  if (/^(hola|buen[oa]s|buen dia|que tal)/.test(t)) return { texto: '¡Hola! Elige un tema o escribe tu duda.', opciones: MENU };
  if (/\bgracias\b/.test(t)) return { texto: 'Con gusto. Si te surge otra duda, aquí estoy.', opciones: MENU };

  return {
    texto: 'No tengo una respuesta preparada para eso. Puedes enviar tu pregunta a la notaría por WhatsApp; ya va escrita.',
    enlace: { texto: 'Enviar mi pregunta', url: whatsappUrl(`Hola, tengo una duda: ${texto}`) },
    opciones: MENU,
  };
}
