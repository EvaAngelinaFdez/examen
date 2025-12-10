import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Persona } from '../../../Clase/Persona';

@Component({
  selector: 'app-hijo',
  imports: [],
  templateUrl: './hijo.html',
  styleUrl: './hijo.css',
})
export class Hijo {
  @Input()
  personas: Persona[]=[];

  @Output()
  calcularIMC = new EventEmitter<number>()

  @Output()
  dejaDieta = new EventEmitter<string>();

  calculaImc(peso: number, altura: number){
    this.calcularIMC.emit(peso);
    this.calcularIMC.emit(altura);
  }
  dietaCalcular(peso: number, altura:number): number{
    let imc =  peso / (altura * altura);
    return imc;
  }
  dejarDieta(nombre: string):void{
    this.dejaDieta.emit(nombre);
  }
  pinchar: boolean = false;
  pinchar2: boolean = false;
}
