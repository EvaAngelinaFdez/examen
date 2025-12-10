import { Component } from '@angular/core';
import { IPersona } from '../../interfaz/IPersona';
import { Hijo } from './hijo/hijo';

@Component({
  selector: 'app-padre',
  imports: [Hijo],
  templateUrl: './padre.html',
  styleUrl: './padre.css',
})
export class Padre {
  personas: IPersona[] = [
    { nombre: 'Juan', peso: 86, altura: 1.75 },
    { nombre: 'María', peso: 65, altura: 1.68 },
    { nombre: 'Carlos', peso: 50, altura: 1.8 },
    { nombre: 'Ana', peso: 80, altura: 1.6 },
  ];

  mensajeDesdeHijo: string = '';

  recibirMensaje(mensaje: string): string {
    this.mensajeDesdeHijo = mensaje;
    return this.mensajeDesdeHijo;
  }
}
