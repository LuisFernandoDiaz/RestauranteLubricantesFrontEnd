import { Categoria } from "./Categoria";

export interface ResponseBuscarCategoria {
    estado: string;
    fecha: string;
    producto: Categoria[];
}