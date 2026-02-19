import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

@Component({
  selector: 'app-producto-detalle',
  imports: [RouterLink],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css',
})
export class ProductoDetalleComponent {
  
  //Inyectar la ruta para que se sepa de dónde viene y permita ir hacia atrás (página anterior)
  private route = inject(ActivatedRoute);

  id = this.route.snapshot.paramMap.get('id')
}
