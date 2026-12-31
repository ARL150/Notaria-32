import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ARTICULOS } from '../../data/articulos.data';
import { Cabecera } from '../cabecera/cabecera';
import { Icono } from '../icono/icono';

@Component({
  selector: 'app-blog',
  imports: [Cabecera, RouterLink, Icono],
  templateUrl: './blog.html',
  styleUrl: './blog.css',
})
export class Blog {
  protected readonly articulos = ARTICULOS;
}
