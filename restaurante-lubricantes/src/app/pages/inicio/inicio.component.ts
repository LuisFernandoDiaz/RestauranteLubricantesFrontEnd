import { Component, inject } from '@angular/core';



import { MatCardModule } from '@angular/material/card'
import { MatTableModule } from '@angular/material/table'


import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../interfaces/Categoria';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [MatCardModule, MatTableModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {


  private categoriaServicio = inject(CategoriaService)
  public listaCategoria: Categoria[] = []
  public displayedColumns: string[] = ['nombre', 'descripcion'];

  constructor() {
    this.categoriaServicio.lista().subscribe({
      next: (data) => {
        if (data.value.length > 0) {
          this.listaCategoria = data.value;
        }
      },
      error: (err) => {
        console.log(err.message);
      }
    })
  }


}
