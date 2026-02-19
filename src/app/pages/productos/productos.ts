import { Component } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-productos',
  imports: [RouterLink],
  templateUrl: './productos.html',
  styleUrl: './productos.css',
})
export class ProductosComponent {

  /*
  Añadimos los productos para que tenga información.

  Estos deberían ser los datos de nuestra ""bbdd" 
  recogidos por la API - Formato JSON
  */ 
  productos = [
    { id: 1, nombre: 'Portátil' },
    { id: 2, nombre: 'Monitor' },
    { id: 3, nombre: 'Teclado' },
  ];
}
