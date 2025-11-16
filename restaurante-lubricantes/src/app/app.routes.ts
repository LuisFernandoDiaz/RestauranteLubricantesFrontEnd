import { Routes } from '@angular/router';
import { LoginComponent } from './pages/login/login.component';
import { RegistroComponent } from './pages/registro/registro.component';
import { InicioComponent } from './pages/inicio/inicio.component';
import { authGuard } from './custom/auth.guard';
import { CrearCategoriaComponent } from './pages/crear-categoria/crear-categoria.component';

export const routes: Routes = [
    { path: "", component: LoginComponent },
    { path: "registro", component: RegistroComponent },
    { path: "inicio", component: InicioComponent, canActivate: [authGuard] }, //aqui añadimos el auth.guard.ts
    { path: "crearcategoria", component: CrearCategoriaComponent },

];
