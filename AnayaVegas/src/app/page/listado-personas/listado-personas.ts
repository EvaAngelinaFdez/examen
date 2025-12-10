import { Component } from '@angular/core';
import { Persona, PERSONAS } from '../../modelo/modelo';
import { DatosPersona } from '../../component/datos-persona/datos-persona';

@Component({
  selector: 'app-listado-personas',
  imports: [DatosPersona],
  templateUrl: './listado-personas.html',
  styleUrl: './listado-personas.css',
})
export class ListadoPersonas {
  listado_personas: Persona[] = PERSONAS;

  mensaje:string = "";

  notificar(nombre:string) {
    this.mensaje = `${nombre} se ha dado de baja.`;
  }
}
