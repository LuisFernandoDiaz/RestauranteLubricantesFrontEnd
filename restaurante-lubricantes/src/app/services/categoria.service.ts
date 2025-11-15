import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { appsettings } from '../setting/appsettings';
import { Observable } from 'rxjs';
import { ResponseCategoria } from '../interfaces/ResponseCategoria';
import { CrearCategoria } from '../interfaces/CrearCategoria';
import { ResponseCrearCategoria } from '../interfaces/ResponseCrearCategoria';
import { BuscarCategoria } from '../interfaces/BuscarCategoria';
import { ResponseBuscarCategoria } from '../interfaces/ResponseBuscarCategoria';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {


  private http = inject(HttpClient);
  private baseUrl: string = appsettings.apiUrl;

  constructor() { }

  lista(): Observable<ResponseCategoria> {
    return this.http.get<ResponseCategoria>(`${this.baseUrl}Categoria/Lista`)
  }


  crearCategoria(objeto: CrearCategoria): Observable<ResponseCrearCategoria> {
    return this.http.post<ResponseCrearCategoria>(`${this.baseUrl}Categoria/Crear`, objeto)
  }


  buscarCategoria(objeto: BuscarCategoria): Observable<ResponseBuscarCategoria> {
    return this.http.post<ResponseBuscarCategoria>(`${this.baseUrl}Categoria/Buscar`, objeto)
  }


}
