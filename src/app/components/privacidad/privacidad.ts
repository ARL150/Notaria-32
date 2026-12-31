import { Component } from '@angular/core';
import { NOTARIA } from '../../data/notaria.data';
import { Cabecera } from '../cabecera/cabecera';

/** Aviso de privacidad integral, con el contenido del artículo 15 de la LFPDPPP (DOF 20/03/2025). */
@Component({
  selector: 'app-privacidad',
  imports: [Cabecera],
  template: `
    <app-cabecera titulo="Aviso de privacidad" texto="Qué datos nos compartes, para qué los usamos y cómo puedes decidir sobre ellos." />
    <div class="seccion">
      <div class="contenedor">
        <section>
          <h2>Quién es responsable</h2>
          <p>La Mtra. Graciela González del Villar, titular de la Notaría Pública 32 de Aguascalientes, es responsable del tratamiento de tus datos personales. Su domicilio es {{ notaria.direccion }}</p>
        </section>
        <section>
          <h2>Qué datos tratamos</h2>
          <ul>
            <li><strong>Al contactarnos:</strong> tu nombre, teléfono o correo, el trámite que te interesa y lo que escribas en tu mensaje.</li>
            <li><strong>Al iniciar un trámite:</strong> los datos y documentos que ese trámite requiera, como identificación oficial, CURP, RFC, domicilio, estado civil, actas del registro civil, escrituras o datos patrimoniales.</li>
          </ul>
          <p>Para el primer contacto no necesitamos datos sensibles, como los de salud, religión u origen étnico. Por favor, no los incluyas en tu mensaje. Si un trámite llegara a requerirlos, te lo informaremos y pediremos tu consentimiento expreso.</p>
        </section>
        <section>
          <h2>Para qué los usamos</h2>
          <ul>
            <li>Responder tus dudas, darte informes y agendar citas.</li>
            <li>Identificarte, preparar y formalizar el trámite que solicites.</li>
            <li>Cumplir las obligaciones legales, fiscales y registrales de la función notarial.</li>
          </ul>
          <p>Estas finalidades son necesarias para atenderte. Para usar tus datos con cualquier otro fin, te pediremos antes tu consentimiento.</p>
        </section>
        <section>
          <h2>Con quién se comparten</h2>
          <p>Cuando el trámite o la ley lo exigen, tus datos se comunican a las autoridades y registros que correspondan, como el Registro Público de la Propiedad o las autoridades fiscales. Estas transferencias no requieren tu consentimiento, conforme al artículo 36 de la Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Si hiciera falta alguna otra, te lo pediremos y podrás aceptarla o rechazarla.</p>
        </section>
        <section>
          <h2>Tus derechos y cómo limitar el uso</h2>
          <p>Puedes pedir acceso a tus datos, su rectificación o cancelación, y oponerte a su uso (derechos ARCO). También puedes limitar su uso o revocar tu consentimiento. Escribe a <a [href]="'mailto:' + notaria.correo">{{ notaria.correo }}</a> o acude a la notaría con:</p>
          <ul>
            <li>Tu nombre y un medio para responderte.</li>
            <li>Un documento que acredite tu identidad o la de tu representante.</li>
            <li>El derecho que quieres ejercer y los datos a los que se refiere.</li>
          </ul>
          <p>Te responderemos en un máximo de veinte días y, si procede, se hará efectivo dentro de los quince días siguientes. La ley permite ampliar estos plazos una vez, cuando se justifique. Algunos datos no pueden cancelarse, por ejemplo los que deben conservarse por ley en los instrumentos notariales.</p>
          <p>Si consideras que no se atendió tu derecho, puedes acudir a la Secretaría Anticorrupción y Buen Gobierno.</p>
        </section>
        <section>
          <h2>Qué pasa en este sitio</h2>
          <ul>
            <li>El formulario no guarda tus datos: abre WhatsApp con tu mensaje y tú decides si lo envías. WhatsApp los trata según sus propias políticas.</li>
            <li>El asistente responde dentro de tu navegador; no envía tus preguntas.</li>
            <li>No usamos cookies propias, publicidad ni herramientas de seguimiento. Tus opciones de accesibilidad se guardan solo en tu dispositivo.</li>
            <li>El mapa es de Google, que puede recibir datos técnicos de tu conexión y usar sus propias cookies. El proveedor que aloja el sitio también puede registrar tu dirección IP por seguridad.</li>
          </ul>
        </section>
        <section>
          <h2>Cambios a este aviso</h2>
          <p>Si este aviso cambia, publicaremos la nueva versión en esta página con su fecha de actualización.</p>
          <p><strong>Última actualización: 31 de diciembre de 2026.</strong></p>
        </section>
      </div>
    </div>
  `,
  styles: `
    section { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 2fr); gap: 0 3rem; padding-block: clamp(1.75rem, 3.5vw, 2.75rem); border-top: 1px solid var(--linea); }
    section:first-child { padding-top: 0; border-top: 0; }
    h2 { grid-row: 1 / 9; color: var(--acento-fuerte); font-size: clamp(1.375rem, 2.2vw, 1.75rem); font-weight: 700; line-height: 1.2; letter-spacing: -0.035em; text-wrap: balance; }
    p + p, p + ul, ul + p { margin-top: 0.875rem; }
    p, ul { grid-column: 2; max-width: 42rem; color: var(--texto-2); line-height: 1.7; }
    ul { display: grid; gap: 0.5rem; padding-left: 1.25rem; list-style: disc; }
    li::marker { color: var(--acento); }
    strong { color: var(--texto); }
    p a { color: var(--acento); font-weight: 600; text-decoration: underline; text-underline-offset: 4px; overflow-wrap: anywhere; }
    @media (max-width: 48rem) { section { grid-template-columns: 1fr; } h2 { grid-row: auto; margin-bottom: 0.75rem; } p, ul { grid-column: 1; } }
  `,
})
export class Privacidad {
  protected readonly notaria = NOTARIA;
}
