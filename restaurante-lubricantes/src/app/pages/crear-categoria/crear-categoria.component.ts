import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CategoriaService } from '../../services/categoria.service';
import { CrearCategoria } from '../../interfaces/CrearCategoria';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-crear-categoria',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './crear-categoria.component.html',
  styleUrl: './crear-categoria.component.css'
})
export class CrearCategoriaComponent {

  private router = inject(Router);
  private categoriaServicio = inject(CategoriaService);

  nombre: string = "";
  descripcion: string = "";

  guardarCategoria() {

    const objeto: CrearCategoria = {
      nombre: this.nombre,
      descripcion: this.descripcion
    };

    this.categoriaServicio.crearCategoria(objeto).subscribe({
      next: (data) => {
        alert("Categoría creada correctamente ✔");
        this.router.navigate(["/inicio"]);
      },
      error: (err) => {
        alert("❌ Error al guardar la categoría");
        console.log(err);
      }
    })

  }

  volver() {
    this.router.navigate(["/inicio"]);
  }

}
