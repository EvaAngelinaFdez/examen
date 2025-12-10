import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Persona } from '../../classes/Persona';

@Component({
  selector: 'app-muestra-personas',
  imports: [],
  templateUrl: './muestra-personas.html',
  styleUrl: './muestra-personas.css',
})
export class MuestraPersonas {

  @Input()
  persona!: Persona;    // la persona con la que vamos a trabajar

  @Output()
  dejoDieta = new EventEmitter<Persona>();

  imc: number = 0.0;
  // aquí almacenamos el estado de su imc
  estadoImc: string = "";

  imcPulsado: boolean = false;

  // no tiene mucho sentido seguir mostrando
  // una persona que ya se dio de baja
  dadoBaja: boolean = false;

  dejarDieta(): void {
    this.dejoDieta.emit(this.persona);
  }

  calcularImc(): void {
    this.imc = (this.persona.peso / this.persona.altura**2);
    if (this.imc < 18.5) {
      this.estadoImc = "Bajo peso";
    } else if (this.imc >= 18.5 && this.imc < 25) {
      this.estadoImc = "Normal";
    } else if (this.imc >= 25 && this.imc < 30) {
      this.estadoImc = "Sobrepeso";
    } else if (this.imc >= 30) {
      this.estadoImc = "Obesidad";
    }
  }

}
