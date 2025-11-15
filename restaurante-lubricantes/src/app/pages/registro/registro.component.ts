import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';


import { AccesoService } from '../../services/acceso.service';
import { Router } from '@angular/router';
import { Usuario } from '../../interfaces/Usuario';

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {

  private accesoService = inject(AccesoService);
  private router = inject(Router);
  private snack = inject(MatSnackBar);
  public formBuild = inject(FormBuilder);

  public formRegistro: FormGroup = this.formBuild.group({
    nombres: ['', Validators.required],
    correo: ['', Validators.required],
    clave: ['', Validators.required]
  })

  registrarse() {
    if (this.formRegistro.invalid) return;

    const objeto: Usuario = {
      nombres: this.formRegistro.value.nombres,
      correo: this.formRegistro.value.correo,
      clave: this.formRegistro.value.clave
    }

    this.accesoService.registrarse(objeto).subscribe({
      next: (data) => {
        if (data.isSuccess) {
          this.router.navigate([''])
        } else {
          this.snack.open(data.message ?? "Credenciales incorrectas", "Cerrar", {
            duration: 3000
          });
        }
      }, error: () => {
        this.snack.open("Error en el servidor, correo existente🚨", "Cerrar", {
          duration: 3000
        });
      }
    })

  }

  volver() {
    this.router.navigate([''])
  }



}
