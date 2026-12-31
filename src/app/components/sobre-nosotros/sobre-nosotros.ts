import { Component } from '@angular/core';
import { AlVer } from '../../core/al-ver';
import { Cabecera } from '../cabecera/cabecera';
import { Notario } from '../notario/notario';
import { Proceso } from '../proceso/proceso';

@Component({
  selector: 'app-sobre-nosotros',
  imports: [AlVer, Cabecera, Notario, Proceso],
  templateUrl: './sobre-nosotros.html',
  styleUrl: './sobre-nosotros.css',
})
export class SobreNosotros {}
