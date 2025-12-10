import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { Persona } from '../../modelo/modelo';

@Component({
  selector: 'app-datos-persona',
  imports: [],
  templateUrl: './datos-persona.html',
  styleUrl: './datos-persona.css',
})
export class DatosPersona {

  @Input()
  persona!: Persona;

  @Output()
  onDejarDieta = new EventEmitter<string>();

  imc:number = 0;
  descripcion:string = "";
  tag_class:string = "";

  calcularImc() {
    this.imc = this.persona.calcularImc();
    

    if (this.imc < 18.5) {
      this.descripcion = "Bajo Peso";
      this.tag_class = "rojo";
    }

    if (this.imc >= 18.5 && this.imc <= 24.9) {
      this.descripcion = "Normal";
      this.tag_class = "verde";
    }

    if (this.imc >= 25 && this.imc <= 29.9) {
      this.descripcion = "Sobre Peso";
      this.tag_class = "naranja";
    }

    if (this.imc >= 30) {
      this.descripcion = "Obesidad";
      this.tag_class = "rojo";
    }
  }

  dejarDieta() {
    this.imc = 0;

    this.onDejarDieta.emit(this.persona.nombre);
  }
}
