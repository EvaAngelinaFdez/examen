import { IPersona } from "./I_Persona";

export class Persona implements IPersona{

    nombre: string;
    altura: number;
    peso: number;

    constructor(nombre:string,altura:number,peso:number){
        this.nombre=nombre;
        this.altura=altura;
        this.peso=peso;

    }
}