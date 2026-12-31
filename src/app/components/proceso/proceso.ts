import { Component } from '@angular/core';
import { AlVer } from '../../core/al-ver';

const TRAZO =
  'M0 120 c50 0 108 -26 126 -66 c12 -32 -18 -44 -36 -18 c-22 35 2 84 50 84 c24 0 28 -22 44 -22 s8 22 36 22 c45 0 97 -32 113 -79 c11 -38 -16 -53 -32 -21 c-20 42 2 100 45 100 c28 0 33 -22 52 -22 s9 22 42 22 c55 0 119 -22 139 -56 c13 -27 -20 -37 -40 -15 c-24 30 2 71 55 71 c20 0 23 -22 36 -22 s7 22 30 22 c50 0 108 -33 126 -82 c12 -40 -18 -55 -36 -22 c-22 44 2 104 50 104 c24 0 28 -22 44 -22 s8 22 36 22 c50 0 108 -29 126 -73 c12 -35 -18 -48 -36 -19 c-22 39 2 92 50 92 c24 0 28 -22 44 -22 s8 22 36 22 c36 0 40 34 -20 40 c-300 22 -640 10 -900 -2';

@Component({
  selector: 'app-proceso',
  imports: [AlVer],
  templateUrl: './proceso.html',
  styleUrl: './proceso.css',
})
export class Proceso {
  protected readonly trazo = TRAZO;
  protected readonly ruta = `path("${TRAZO}")`;
  protected readonly pasos = [
    { titulo: 'Cuéntanos', texto: 'Escríbenos o llámanos y dinos qué necesitas resolver.' },
    { titulo: 'Reúne', texto: 'Te decimos qué documentos preparar según tu trámite.' },
    { titulo: 'Revisamos', texto: 'Se revisa la información y se redacta el documento.' },
    { titulo: 'Firmas', texto: 'Se te explica el alcance del acto y firmas ante la notaria.' },
    { titulo: 'Recibes', texto: 'Te llevas tu documento y, si aplica, se inscribe en el registro.' },
  ];
}
