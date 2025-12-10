import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Persona } from '../Persona';
import { Padre } from "../padre/padre";

@Component({
  selector: 'app-hijo',
  standalone: true,
  imports: [Padre],
  templateUrl: './hijo.html',
  styleUrl: './hijo.css',
})
export class Hijo {
  
  @Input() mensaje!: string;
  @Output() datosPersona = new EventEmitter<string>();

  // Botones personas
  botones: string[] = ['Ana', 'Maria', 'Juan', 'Jose'];
  // Persona elegida por el usuario
  person: string = "";

  personas: Persona[] = [
    {
      nombre: 'Ana',
      peso: 57,
      altura: 1.65,
    },
    {
      nombre: 'Maria',
      peso: 62,
      altura: 1.69,
    },
    {
      nombre: 'Juan',
      peso: 77,
      altura: 1.75,
    },
    {
      nombre: 'Jose',
      peso: 98,
      altura: 1.73,
    }
  ];
  
  datosPerson() {
    this.datosPersona.emit(" Este es un mensaje enviado desde: "+ this.mensaje);
  }
}