import { Component } from '@angular/core';
import { Inicio } from '../inicio/inicio';
import { Servicios } from '../servicios/servicios';
import { Documentos } from '../documentos/documentos';
import { Destacados } from '../destacados/destacados';
import { Notario } from '../notario/notario';
import { Faq } from '../faq/faq';
import { Lecturas } from '../lecturas/lecturas';
import { Ubicacion } from '../ubicacion/ubicacion';
import { Opiniones } from '../opiniones/opiniones';
import { ContactoRedes } from '../contacto-redes/contacto-redes';

@Component({
  selector: 'app-home',
  imports: [Documentos, Inicio, Servicios, Destacados, Notario, Faq, ContactoRedes, Opiniones, Lecturas, Ubicacion],
  templateUrl: './home.html',
})
export class Home {}
