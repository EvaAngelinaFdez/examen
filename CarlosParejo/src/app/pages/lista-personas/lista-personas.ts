import { Component, OnInit } from '@angular/core';
import { Persona } from '../../classes/Persona';
import { MuestraPersonas } from "../../components/muestra-personas/muestra-personas";

@Component({
  selector: 'app-lista-personas',
  imports: [MuestraPersonas],
  templateUrl: './lista-personas.html',
  styleUrl: './lista-personas.css',
})
export class ListaPersonas implements OnInit {
  personas: Persona[]=[];

  ngOnInit(): void {
    // precarguemos los datos
    this.personas.push(new Persona("Sara", 70, 1.7));
    this.personas.push(new Persona("Silvia", 65, 1.5));
    this.personas.push(new Persona("Iván", 40, 1.68));
    this.personas.push(new Persona("Juan", 90, 1.7));
  }

  // recibe la baja de una persona y muestra un encabezado
  // para notificar
  recibirBaja(persona: Persona) {
    let elementoBaja = document.createElement("h2");
    elementoBaja.innerText = `- ${persona.nombre} se ha dado de baja`;
    document.body.appendChild(elementoBaja);
  }

}
