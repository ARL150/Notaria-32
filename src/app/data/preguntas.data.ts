export type Tema = 'Generales' | 'Testamentos y herencias' | 'Inmuebles' | 'Poderes' | 'Empresas';

export interface Pregunta {
  tema: Tema;
  pregunta: string;
  respuesta: string;
  /** Se muestra también en la página de inicio */
  destacada?: boolean;
}

/* Contenido informativo. Fundamento local: Código Civil del Estado de Aguascalientes,
   art. 1406 (testamento posterior), 1423 (testamento público abierto, reforma de octubre de 2026)
   y 2467 (terminación y vigencia del poder). Lo debe validar la notaría ante cualquier reforma. */
export const PREGUNTAS: Pregunta[] = [
  { tema: 'Inmuebles', destacada: true, pregunta: '¿Qué documentos necesito para un trámite de compraventa?', respuesta: 'Necesitas identificación oficial, comprobante de domicilio, escrituras previas y CURP. También puede variar según el caso.' },
  { tema: 'Testamentos y herencias', destacada: true, pregunta: '¿Puedo realizar un testamento sin testigos?', respuesta: 'En general, sí. El Congreso de Aguascalientes aprobó en octubre de 2026 que los testigos sean opcionales en el testamento público abierto. Siguen siendo necesarios en casos específicos, por ejemplo, si la persona no sabe o no puede firmar, o tiene una discapacidad visual, auditiva o del habla. Te confirmamos lo que aplica en tu caso.' },
  { tema: 'Generales', destacada: true, pregunta: '¿Cuánto tarda un trámite notarial?', respuesta: 'Depende del tipo de trámite, pero generalmente entre 3 y 10 días hábiles.' },
  { tema: 'Generales', destacada: true, pregunta: '¿Cuánto cuesta un trámite?', respuesta: 'Depende del acto, del valor de la operación y de los impuestos y derechos que correspondan. Escríbenos qué necesitas y te orientamos sobre el costo de tu caso.' },
  { tema: 'Poderes', destacada: true, pregunta: '¿Cuánto dura un poder notarial?', respuesta: 'En Aguascalientes, un poder dura como máximo cinco años. También termina antes si lo revocas, si se cumple el plazo o el asunto para el que lo diste, o si fallece quien lo otorgó o quien lo recibió.' },
  { tema: 'Testamentos y herencias', destacada: true, pregunta: '¿Puedo cambiar mi testamento después?', respuesta: 'Sí, las veces que quieras. Al hacer uno nuevo, el anterior queda sin efecto, salvo que en el nuevo indiques que quieres conservarlo en todo o en parte.' },
  { tema: 'Generales', pregunta: '¿Qué hace un notario público?', respuesta: 'Es un profesional del derecho con fe pública. Verifica la identidad de las personas, les explica el alcance de lo que van a firmar, da forma legal al acto y conserva el original en su protocolo. Actúa de manera imparcial: no representa a una sola de las partes.' },
  { tema: 'Generales', pregunta: '¿Tengo que hacer algo antes de ir?', respuesta: 'Te conviene escribirnos por WhatsApp o llamarnos. Así te decimos qué documentos llevar y evitas dar dos vueltas.' },
  { tema: 'Generales', pregunta: '¿Qué formas de pago aceptan?', respuesta: 'Efectivo, transferencia bancaria y depósitos.' },
  { tema: 'Generales', pregunta: '¿Qué documento me entregan al terminar?', respuesta: 'El original firmado se queda en el protocolo de la notaría. A ti se te entrega un testimonio o una copia certificada, según el trámite, con el que acreditas el acto.' },
  { tema: 'Testamentos y herencias', pregunta: '¿Qué necesito para hacer mi testamento?', respuesta: 'Tu identificación oficial, el nombre completo de las personas a las que quieres heredar y haber pensado quién será tu albacea, la persona que se encargará de que se cumpla tu voluntad.' },
  { tema: 'Testamentos y herencias', pregunta: 'Mi familiar no dejó testamento, ¿qué hacemos?', respuesta: 'Se tramita una sucesión intestamentaria. Si todos los herederos son mayores de edad y están de acuerdo, es posible que pueda llevarse ante notario; si hay menores o desacuerdos, corresponde a un juzgado. Cuéntanos tu caso y lo revisamos.' },
  { tema: 'Inmuebles', pregunta: '¿Por qué es importante escriturar?', respuesta: 'La escritura acredita que la propiedad es tuya. Al inscribirla en el Registro Público de la Propiedad, tu derecho queda protegido frente a otras personas y es más sencillo vender, heredar o solicitar un crédito.' },
  { tema: 'Inmuebles', pregunta: '¿Qué significan usufructo y nuda propiedad?', respuesta: 'El usufructo es el derecho temporal de usar y disfrutar un bien ajeno. La nuda propiedad es la de quien conserva la titularidad mientras tanto. Un ejemplo común: los padres donan la casa a sus hijos y se reservan el usufructo para seguir viviendo en ella.' },
  { tema: 'Poderes', pregunta: '¿Qué diferencia hay entre un poder general y uno especial?', respuesta: 'El general autoriza a la otra persona para un conjunto amplio de actos, como administrar tus bienes. El especial se limita a un asunto concreto, como vender una casa determinada.' },
  { tema: 'Poderes', pregunta: '¿Puedo cancelar un poder que ya di?', respuesta: 'Por regla general, sí: se llama revocación. Es importante avisar a la persona que lo tenía y a quienes trataban con ella, y recuperar el documento. Hay excepciones cuando el poder formaba parte de un contrato.' },
  { tema: 'Empresas', pregunta: '¿Qué necesito para constituir una sociedad?', respuesta: 'Los datos e identificaciones de los socios, algunas opciones de nombre para solicitar su autorización, la actividad de la empresa, el capital que aportará cada quien y quién la va a administrar.' },
  { tema: 'Empresas', pregunta: '¿Para qué sirve protocolizar un acta de asamblea?', respuesta: 'Para que los acuerdos de los socios queden formalizados ante notario. Suele ser necesario cuando se cambian los estatutos o se nombran administradores y apoderados, y permite inscribirlos en el Registro Público de Comercio.' },
];
