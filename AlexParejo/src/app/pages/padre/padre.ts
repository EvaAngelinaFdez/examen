import { Component, OnInit } from '@angular/core';
import { Persona } from '../../../Clase/Persona';
import { Hijo } from "../hijo/hijo";

@Component({
  selector: 'app-padre',
  imports: [Hijo],
  templateUrl: './padre.html',
  styleUrl: './padre.css',
})
export class Padre implements OnInit{
  
  personas: Persona[] = [];

  ngOnInit(): void {
      this.personas.push(new Persona("Alex",72,1.70));
      this.personas.push(new Persona("Hector",64,1.82));
      this.personas.push(new Persona("Raul",60,1.75));
      this.personas.push(new Persona("David",63,1.83));
    }

  dietaDejar(nombre:string){
    for(let i = 0; i < this.personas.length; i++){
      if(this.personas[i].nombre == nombre){
        this.personas[i].nombre = "Ha dejado la dieta";
      }
    }
  }
  dietaCalcular(peso: number, altura:number): number{
    return peso / (altura * altura);
  }
  
}
