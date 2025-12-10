import { Component, EventEmitter, Output } from '@angular/core';
import { IPersona } from '../Interface/I_Persona';
import { Persona } from '../Interface/Persona';
import { HijoSon } from "../hijo-son/hijo-son";


@Component({
  selector: 'app-padre-pagina',
  imports: [HijoSon],
  templateUrl: './padre-pagina.html',
  styleUrl: './padre-pagina.css',
})
export class PadrePagina {

  persona !: IPersona;
  datoRecibido:string="";
 
  personasList: Persona[]= [
    new Persona("Laura", 1.70, 85),
    new Persona("Luis", 1.60, 90),
    new Persona("Lola", 1.30, 90),
    new Persona("Pedro", 1.90, 100),
  ];

  recibeNumeroHijo(datoRecibido:string):void{
    this.datoRecibido= `Dice el hijo ${datoRecibido}`;
  }








}
