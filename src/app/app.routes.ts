import { Routes } from '@angular/router';
import { InicioComponent } from './pages/inicio/inicio';
import { Pagina404Component } from './pages/pagina404/pagina404';
import { ProductoDetalleComponent } from './pages/producto-detalle/producto-detalle';
import { ProductosComponent } from './pages/productos/productos';

export const routes: Routes = [
    // 1. Al entrar en /, redirige a /inicio
    { path: '', redirectTo: 'inicio', pathMatch: 'full'},
    
    // 2. Rutas Normales
    { path: 'inicio', component: InicioComponent },
    { path: 'productos', component: ProductosComponent },
    

    // 3. Ruta con parámetro - hay que meter el id después de la barra para indicar qué producto es
    { path: 'producto/:id', component: ProductoDetalleComponent },

    // 4. Ruta comodín - siempre va al final
    { path: '**', component: Pagina404Component },
];
