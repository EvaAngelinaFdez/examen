import { Component, Input, numberAttribute } from '@angular/core';
import { Persona } from '../Persona';
import { Hijo } from "../hijo/hijo";

@Component({
  selector: 'app-padre',
  standalone: true,
  imports: [Hijo],
  templateUrl: './padre.html',
  styleUrl: './padre.css',
})
export class Padre {

  @Input()  Persona!: Persona;

  constructor() {}
  //imc: number;
  
  componenteHijo = 'Componente hijo';
  datosRecibidos = '';

  recibirDatos(mensaje: Persona) {
    //this.datosRecibidos = mensaje;
  }

   
  //imc: number;
  dejarDieta(imc: number) {
    if (imc < 18.5) {
      console.log(" Bajo Peso")
    } else if (imc>= 18.5 || imc<= 24.9) {
      console.log(" Normal")
    } else if (imc >= 25 || imc <= 29.9) {
      console.log(" Sobrepeso")
    } else {
      console.log(" Obesidad")
    }

  }
  
  calcular() {
    //imc: numbe
    let imc = (this.Persona.peso/(this.Persona.altura*this.Persona.altura));

    this.dejarDieta(imc);
  }

}
