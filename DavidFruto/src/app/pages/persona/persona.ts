import { Component, Input } from '@angular/core';


@Component({
  selector: 'app-persona',
  imports: [],
  templateUrl: './persona.html',
  styleUrl: './persona.css'
})
export class Persona {

  IMC: number = 0;
  nombre: string = '';
  peso: number = 0;
  altura: number = 0;

  resultado = '';

  calcularIMC() {
    if (this.altura > 0) {
      this.IMC = this.peso / ((this.altura / 100) * (this.altura / 100)); 
      if (this.IMC < 18.5) {
        this.resultado = 'Bajo peso';
      }
      else if (this.IMC >= 18.5 && this.IMC < 24.9) {
        this.resultado = 'Normal';
      }
      else if (this.IMC >= 25 && this.IMC < 29.9) {
        this.resultado = 'Sobrepeso';
      }
      else {
        this.resultado = 'Obesidad';
      }
    }
  }

  sara() {
    this.nombre = "Sara"
    this.peso = 70
    this.altura = 1.7
  }

  silvia(){
    this.nombre = "Silvia"
    this.peso = 65
    this.altura = 1.5
  }

  ivan(){
    this.nombre = "Ivan"
    this.peso = 40
    this.altura = 1.68
  }

  juan(){
    this.nombre = "Juan"
    this.peso = 90
    this.altura = 1.7
  }
  
}
