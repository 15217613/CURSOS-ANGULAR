import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule], // RouterModule permite usar un recurso para llamar la pagina sin recargarla
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header {

}
