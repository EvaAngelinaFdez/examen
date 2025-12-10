import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IPersona } from '../../../interfaz/IPersona';

@Component({
  selector: 'app-hijo',
  imports: [],
  templateUrl: './hijo.html',
  styleUrl: './hijo.css',
})
export class Hijo {
  @Input() persona!: IPersona;
  @Output() dejarDieta = new EventEmitter<string>();

  imc: number | null = null;
  descripcion: string = '';
  color: string = '';

  // Método para calcular el IMC
  calcularIMC(): void {
    this.imc = Number((this.persona.peso / (this.persona.altura * this.persona.altura)).toFixed(2));

    // Determinar categoría según IMC
    if (this.imc < 18.5) {
      this.descripcion = 'Bajo peso';
      this.color = 'red';
    } else if (this.imc < 24.9) {
      this.descripcion = 'Peso normal';
      this.color = 'green';
    } else if (this.imc < 29.9) {
      this.descripcion = 'Sobrepeso';
      this.color = 'orange';
    } else {
      this.descripcion = 'Obesidad';
      this.color = 'red';
    }
  }

  // Método que se ejecuta al pulsar "Dejar dieta"
  botonDejarDieta(): void {
    const mensaje = `${this.persona.nombre} ha decidido dejar la dieta`;
    this.dejarDieta.emit(mensaje); // Emitir el mensaje al padre
  }
}
