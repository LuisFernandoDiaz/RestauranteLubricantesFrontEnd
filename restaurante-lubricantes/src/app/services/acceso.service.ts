import { inject, Injectable } from '@angular/core';
import { appsettings } from '../setting/appsettings';
import { HttpClient } from '@angular/common/http';
import { Usuario } from '../interfaces/Usuario';
import { Observable } from 'rxjs';
import { ResponseAcceso } from '../interfaces/ResponseAcceso';
import { Login } from '../interfaces/Login';
import { ValidarToken } from '../interfaces/ValidarToken';


@Injectable({
  providedIn: 'root'
})
export class AccesoService {


  private http = inject(HttpClient);
  private baseUrl: string = appsettings.apiUrl;


  constructor() { }

  registrarse(objeto: Usuario): Observable<ResponseAcceso> {
    return this.http.post<ResponseAcceso>(`${this.baseUrl}Acceso/Registrarse`, objeto)
  }

  login(objeto: Login): Observable<ResponseAcceso> {
    return this.http.post<ResponseAcceso>(`${this.baseUrl}Acceso/Login`, objeto)
  }


  validarToken(token: string): Observable<ValidarToken> {
    return this.http.get<ValidarToken>(`${this.baseUrl}Acceso/ValidarToken?token=${token}`)
  }

}
