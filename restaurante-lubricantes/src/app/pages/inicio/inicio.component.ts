import { Component, inject } from '@angular/core';



import { MatCardModule } from '@angular/material/card'
import { MatTableModule } from '@angular/material/table'


import { CategoriaService } from '../../services/categoria.service';
import { Categoria } from '../../interfaces/Categoria';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BuscarCategoria } from '../../interfaces/BuscarCategoria';
import { ResponseBuscarCategoria } from '../../interfaces/ResponseBuscarCategoria';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [MatCardModule, MatTableModule, CommonModule, FormsModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {



  private router = inject(Router);
  private categoriaServicio = inject(CategoriaService);


  public listaCategoria: Categoria[] = [];
  public listaBusqueda: Categoria[] = [];

  textoBuscar: string = "";



  buscar() {
    if (this.textoBuscar.trim() === "") {
      alert("Ingrese texto para buscar");
      return;
    }

    const obj = { nombre: this.textoBuscar };




    this.categoriaServicio.buscarCategoria(obj).subscribe({
      next: (data) => {
        if (data.estado == "ok") {
          this.listaBusqueda = data.producto;
        } else {
          alert("No se encontraron resultados");
          this.listaBusqueda = []; // Limpia tabla
        }
      },
      error: (err) => {
        console.log(err);
      }
    });
  }


  constructor() {
    this.categoriaServicio.lista().subscribe({
      next: (data) => {
        if (data.value.length > 0) {
          this.listaCategoria = data.value;
        }
      },
      error: (err) => console.log(err.message)
    });
  }


  irCrearCategoria() {
    this.router.navigate(["crearcategoria"]);
  }



  limpiarBusqueda() {
    this.listaBusqueda = [];
    this.textoBuscar = "";
  }

}
