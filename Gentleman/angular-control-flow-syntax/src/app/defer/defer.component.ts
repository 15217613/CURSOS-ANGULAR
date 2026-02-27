import { Component } from '@angular/core';

@Component({
  selector: 'app-defer',
  imports: [],
  templateUrl: './defer.component.html',
  styleUrl: './defer.component.scss'
})
export class DeferComponent {
  // Permite cargar contenido de forma diferida segun una condicion
  // mejora el rendimiento, aplica lazy loading, retraza la carga de partes no criticas de la app
  isImageVisible = false;

  showImage() {
    this.isImageVisible = true;
  }
}
