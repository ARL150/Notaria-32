/** Cada trámite tiene su propia página en /servicios/:slug. */
export interface Tramite {
  slug: string;
  area: string;
  nombre: string;
  descripcion: string;
  intro: string[];
  sirve: string[];
  documentos: string[];
  preguntas: { pregunta: string; respuesta: string }[];
}

/* Contenido informativo; lo debe validar la notaría ante cualquier reforma. */
export const TRAMITES: Tramite[] = [
  {
    slug: 'testamentos',
    area: 'personal',
    nombre: 'Testamentos',
    descripcion: 'Haz tu testamento ante notario en Aguascalientes. Qué necesitas, cómo se firma y si requieres testigos. Notaría Pública 32.',
    intro: [
      'El testamento es el documento con el que decides quién recibirá tus bienes. Hacerlo ante notario le da certeza: la notaria confirma tu identidad y tu voluntad, redacta el documento y conserva el original en su protocolo.',
      'No necesitas ser una persona mayor ni tener muchas propiedades. Basta con querer que tu familia no tenga que resolverlo después.',
    ],
    sirve: ['Decidir quién hereda y en qué proporción', 'Nombrar tutor para tus hijos menores de edad', 'Elegir a tu albacea, quien hará cumplir tu voluntad', 'Evitar desacuerdos y un trámite más largo para tu familia'],
    documentos: ['Identificación oficial vigente y CURP', 'Comprobante de domicilio', 'Nombre completo de tus herederos', 'Nombre de tu albacea y, si aplica, del tutor'],
    preguntas: [
      { pregunta: '¿Necesito llevar testigos?', respuesta: 'En general, no. El Congreso de Aguascalientes aprobó en octubre de 2026 que sean opcionales. Siguen siendo necesarios en casos específicos, por ejemplo, si la persona no sabe o no puede firmar.' },
      { pregunta: '¿Tengo que hacer una lista de todos mis bienes?', respuesta: 'No es indispensable. Puedes nombrar herederos de todo tu patrimonio, incluso de lo que adquieras después, o dejar bienes determinados a personas concretas.' },
      { pregunta: '¿Pierdo el control de mis bienes al hacer testamento?', respuesta: 'No. El testamento surte efectos hasta tu fallecimiento. Mientras tanto puedes vender, donar o cambiar de opinión y hacer uno nuevo.' },
    ],
  },
  {
    slug: 'compraventa-de-inmuebles',
    area: 'inmobiliario',
    nombre: 'Compraventa de inmuebles',
    descripcion: 'Escritura la compraventa de tu casa o terreno en Aguascalientes: documentos, pasos e impuestos que intervienen. Notaría Pública 32.',
    intro: [
      'Comprar una casa o un terreno es de las decisiones económicas más importantes de una familia. La escritura es la que acredita que la propiedad es tuya; un contrato privado, por sí solo, no te da la misma seguridad.',
      'Antes de la firma se revisa la situación de la propiedad: quién es el dueño y si tiene gravámenes, como una hipoteca o un embargo. Después se redacta la escritura, se firma y se tramita su inscripción en el Registro Público de la Propiedad.',
    ],
    sirve: ['Comprar o vender casa, terreno, departamento o local', 'Confirmar que la propiedad está libre de gravámenes', 'Comprar con crédito hipotecario', 'Regularizar una compra que se quedó en contrato privado'],
    documentos: ['Identificación oficial y CURP de ambas partes', 'Escritura de la propiedad', 'Comprobante de predial y agua al corriente', 'Comprobante de domicilio', 'Acta de matrimonio, si aplica', 'Constancia de situación fiscal'],
    preguntas: [
      { pregunta: '¿Quién paga los gastos de escrituración?', respuesta: 'Es costumbre que el comprador cubra la escritura y el impuesto por adquirir el inmueble, y que el vendedor cubra el impuesto sobre la renta por su ganancia. Las partes pueden acordar algo distinto en lo que la ley permite.' },
      { pregunta: '¿Se paga ISR al vender una casa?', respuesta: 'Depende. La ley contempla una exención para la venta de casa habitación si se cumplen ciertos requisitos y límites. Conviene revisarlo antes de cerrar el trato.' },
      { pregunta: '¿Puedo escriturar si compré hace años con un contrato privado?', respuesta: 'Muchas veces sí, pero depende de los documentos que conserves y de que el vendedor pueda firmar. Trae lo que tengas y revisamos las opciones.' },
    ],
  },
  {
    slug: 'donaciones',
    area: 'inmobiliario',
    nombre: 'Donaciones',
    descripcion: 'Dona una propiedad a tus hijos o familiares ante notario en Aguascalientes, con o sin reserva de usufructo. Notaría Pública 32.',
    intro: [
      'Con una donación transmites un bien en vida y de forma gratuita. Es común que los padres donen la casa a sus hijos para dejar las cosas claras desde ahora.',
      'Si quieres seguir viviendo en la propiedad, puedes reservarte el usufructo: tus hijos quedan como dueños de la nuda propiedad y tú conservas el derecho de usarla y disfrutarla.',
    ],
    sirve: ['Pasar una propiedad a tus hijos en vida', 'Donar y conservar el derecho de vivir ahí', 'Ordenar el patrimonio familiar', 'Transmitir la parte que te corresponde de un bien'],
    documentos: ['Identificación oficial y CURP de quien dona y quien recibe', 'Escritura de la propiedad', 'Predial y agua al corriente', 'Actas que acrediten el parentesco', 'Acta de matrimonio, si aplica'],
    preguntas: [
      { pregunta: '¿Es mejor donar o hacer testamento?', respuesta: 'Depende de lo que busques. La donación transmite la propiedad ahora; el testamento, hasta que faltes, y puedes cambiarlo cuando quieras. Conviene comparar los costos y los efectos de cada uno.' },
      { pregunta: '¿Se pagan impuestos por una donación entre padres e hijos?', respuesta: 'La ley del impuesto sobre la renta contempla exenciones para donaciones entre padres e hijos, con ciertas condiciones. Puede haber otros impuestos y derechos locales. Te orientamos según tu caso.' },
    ],
  },
  {
    slug: 'poderes-notariales',
    area: 'personal',
    nombre: 'Poderes notariales',
    descripcion: 'Otorga o revoca un poder notarial en Aguascalientes. Tipos de poder, vigencia máxima de cinco años y documentos. Notaría Pública 32.',
    intro: [
      'Con un poder notarial autorizas a una persona de confianza para que actúe en tu nombre: vender una casa, cobrar, firmar o representarte en un juicio.',
      'Lo importante es otorgar solo las facultades necesarias. La notaria te explica qué podrá hacer la otra persona con cada tipo de poder antes de que firmes.',
    ],
    sirve: ['Vender o administrar una propiedad si no puedes estar presente', 'Que un abogado te represente en un juicio', 'Que un familiar haga trámites por ti', 'Dejar sin efecto un poder que ya no quieres mantener'],
    documentos: ['Identificación oficial vigente y CURP', 'Comprobante de domicilio', 'Nombre completo de la persona a la que darás el poder', 'Escritura del inmueble, si el poder es para venderlo', 'El poder original, si lo vas a revocar'],
    preguntas: [
      { pregunta: '¿Cuánto dura un poder notarial en Aguascalientes?', respuesta: 'Como máximo cinco años, según el Código Civil del Estado. Puedes fijar un plazo menor o revocarlo antes.' },
      { pregunta: '¿Tiene que ir la persona que recibe el poder?', respuesta: 'Por lo general basta con que acuda quien lo otorga, con los datos completos de la otra persona. Te lo confirmamos según el tipo de poder.' },
      { pregunta: '¿El poder sirve después de que muere quien lo dio?', respuesta: 'Por regla general, no: el poder termina con la muerte de quien lo otorgó. Para disponer de los bienes después hace falta un testamento o una sucesión.' },
    ],
  },
  {
    slug: 'constitucion-de-sociedades',
    area: 'mercantil',
    nombre: 'Constitución de sociedades',
    descripcion: 'Constituye tu empresa en Aguascalientes: acta constitutiva, tipos de sociedad, documentos y pasos. Notaría Pública 32.',
    intro: [
      'El acta constitutiva es el nacimiento legal de tu empresa. Ahí se establece quiénes son los socios, cuánto aporta cada uno, a qué se dedica la empresa y quién la administra.',
      'Vale la pena dedicarle tiempo a los estatutos: son las reglas que van a aplicar si un socio quiere salir, si entra otro o si no están de acuerdo.',
    ],
    sirve: ['Separar tu patrimonio personal del de la empresa', 'Abrir una cuenta bancaria a nombre de la empresa', 'Asociarte con reglas claras', 'Contratar y facturar como persona moral'],
    documentos: ['Identificación oficial y CURP de los socios', 'Constancia de situación fiscal de cada socio', 'Comprobante de domicilio', 'Varias opciones de nombre para la empresa', 'Capital, actividad y administración acordados'],
    preguntas: [
      { pregunta: '¿Cuántos socios necesito?', respuesta: 'Para una sociedad anónima o una sociedad de responsabilidad limitada se requieren al menos dos.' },
      { pregunta: '¿Quién autoriza el nombre de la empresa?', respuesta: 'La Secretaría de Economía. Por eso conviene llevar varias opciones, por si la primera no está disponible.' },
      { pregunta: '¿Qué sigue después de firmar el acta?', respuesta: 'La inscripción en el Registro Público de Comercio y en el Registro Federal de Contribuyentes, además de los permisos que requiera tu actividad.' },
    ],
  },
  {
    slug: 'actas-de-asamblea',
    area: 'mercantil',
    nombre: 'Actas de asamblea',
    descripcion: 'Protocoliza actas de asamblea en Aguascalientes: cambios de administración, socios, capital y estatutos. Notaría Pública 32.',
    intro: [
      'Las decisiones importantes de una empresa se toman en asamblea y quedan por escrito en un acta. Protocolizarla ante notario formaliza esos acuerdos y permite inscribirlos cuando la ley lo pide.',
      'Es lo que suelen solicitar bancos y autoridades para reconocer a un nuevo administrador o apoderado.',
    ],
    sirve: ['Nombrar o cambiar administradores y apoderados', 'Modificar los estatutos', 'Aumentar o reducir el capital', 'Formalizar la entrada o salida de socios'],
    documentos: ['Acta de asamblea firmada', 'Acta constitutiva y sus modificaciones', 'Lista de asistencia y convocatoria, si aplica', 'Libros de la sociedad', 'Identificación oficial de quien acude a protocolizar'],
    preguntas: [
      { pregunta: '¿Tienen que acudir todos los socios?', respuesta: 'Normalmente no. Acude la persona que la propia asamblea designó como delegada para formalizar los acuerdos.' },
      { pregunta: '¿Todas las actas se deben protocolizar?', respuesta: 'No todas. Depende del acuerdo: los cambios a los estatutos, por ejemplo, sí se formalizan ante notario. Envíanos el acta y te decimos.' },
    ],
  },
  {
    slug: 'certificacion-de-documentos',
    area: 'otros',
    nombre: 'Certificación de documentos',
    descripcion: 'Copias certificadas ante notario en Aguascalientes: qué documentos puedes certificar y qué llevar. Notaría Pública 32.',
    intro: [
      'Una copia certificada es la que el notario coteja con el original y hace constar que coincide. Te sirve para entregar documentos importantes sin desprenderte del original.',
      'La certificación da fe de que la copia es fiel al documento que presentas.',
    ],
    sirve: ['Entregar copias a bancos, escuelas o autoridades', 'Participar en licitaciones', 'Conservar tu original a salvo', 'Integrar expedientes legales'],
    documentos: ['El documento original, completo y legible', 'Identificación oficial', 'Número de copias que necesitas'],
    preguntas: [
      { pregunta: '¿Puedo certificar una copia si no tengo el original?', respuesta: 'Para cotejar se necesita el original u otra copia certificada. Si lo perdiste, primero hay que obtener una reposición con quien lo emitió.' },
      { pregunta: '¿Una copia certificada es lo mismo que una apostilla?', respuesta: 'No. La certificación confirma que la copia coincide con el original; la apostilla es un trámite de gobierno para que un documento público tenga validez en otro país.' },
    ],
  },
  {
    slug: 'fe-de-hechos',
    area: 'otros',
    nombre: 'Fe de hechos',
    descripcion: 'Fe de hechos notarial en Aguascalientes: deja constancia legal de una situación, entrega o estado de un inmueble. Notaría Pública 32.',
    intro: [
      'En una fe de hechos, la notaria hace constar lo que percibe directamente: el estado de una casa, la entrega de un documento o lo que ocurre en un lugar y momento determinados.',
      'El resultado es un acta que puede servirte como prueba si más adelante hay un desacuerdo.',
    ],
    sirve: ['Documentar daños en un inmueble', 'Dejar constancia de cómo entregas o recibes una propiedad', 'Notificar formalmente a una persona', 'Registrar lo que ocurre en una reunión o entrega'],
    documentos: ['Identificación oficial', 'Domicilio y descripción de lo que se hará constar', 'Documento que acredite tu interés: contrato, escritura o similar', 'Fecha y hora en que se requiere'],
    preguntas: [
      { pregunta: '¿Con cuánta anticipación debo pedirla?', respuesta: 'En cuanto sepas que la necesitas. Llámanos para revisar la disponibilidad, sobre todo si el hecho ocurrirá en una fecha exacta.' },
      { pregunta: '¿La fe de hechos resuelve el conflicto?', respuesta: 'No lo resuelve por sí misma, pero deja constancia de lo ocurrido con el respaldo de la fe pública.' },
    ],
  },
  {
    slug: 'ratificacion-de-firmas',
    area: 'otros',
    nombre: 'Ratificación de firmas',
    descripcion: 'Ratifica ante notario la firma de contratos y documentos privados en Aguascalientes. Requisitos y pasos. Notaría Pública 32.',
    intro: [
      'Al ratificar una firma, las personas que firmaron un documento privado confirman ante notario que la firma es suya y que reconocen su contenido.',
      'Le da mayor certeza a contratos, convenios y cartas, porque la identidad de quienes firman queda acreditada.',
    ],
    sirve: ['Dar más certeza a un contrato de arrendamiento', 'Formalizar convenios entre particulares', 'Cumplir con lo que pide un banco o una autoridad', 'Evitar que alguien desconozca su firma'],
    documentos: ['El documento que se va a ratificar, con todas sus hojas', 'Identificación oficial vigente de cada firmante', 'Poder o acta constitutiva, si alguien firma por una empresa'],
    preguntas: [
      { pregunta: '¿Tienen que ir todas las personas que firmaron?', respuesta: 'Sí, cada persona ratifica su propia firma y debe identificarse.' },
      { pregunta: '¿Ratificar convierte mi contrato en escritura pública?', respuesta: 'No. Sigue siendo un documento privado, con firmas reconocidas ante notario. Hay actos, como la compraventa de un inmueble, que pueden requerir escritura.' },
    ],
  },
];
