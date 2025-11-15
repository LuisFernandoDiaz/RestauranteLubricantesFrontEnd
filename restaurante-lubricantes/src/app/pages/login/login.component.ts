import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';


import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar } from '@angular/material/snack-bar';


import { AccesoService } from '../../services/acceso.service';
import { Router } from '@angular/router';
import { Login } from '../../interfaces/Login';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {


  private accesoService = inject(AccesoService);
  private router = inject(Router);
  private snack = inject(MatSnackBar);
  public formBuild = inject(FormBuilder);

  public formLogin: FormGroup = this.formBuild.group({
    correo: ['', Validators.required],
    clave: ['', Validators.required]
  })

  iniciarSesion() {
    if (this.formLogin.invalid) return;

    const objeto: Login = {
      correo: this.formLogin.value.correo,
      clave: this.formLogin.value.clave
    }

    this.accesoService.login(objeto).subscribe({
      next: (data) => {
        if (data.isSuccess) {
          localStorage.setItem("token", data.token)
          this.router.navigate(['inicio'])
        } else {
          this.snack.open(data.message ?? "Credenciales incorrectas", "Cerrar", {
            duration: 3000
          });
        }
      },
      error: () => {
        this.snack.open("Error en el servidor 🚨", "Cerrar", {
          duration: 3000
        });
      }
    })
  }

  registrarse() {
    this.router.navigate(['registro'])
  }

}
