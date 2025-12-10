import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Persona } from '../Interface/Persona';

@Component({
  selector: 'app-hijo-son',
  imports: [],
  templateUrl: './hijo-son.html',
  styleUrl: './hijo-son.css',
})
export class HijoSon {

@Input()
  recibePersonas!:Persona[];
muestroImc:boolean=false;

controlMuestroImc():boolean{
  if(!this.muestroImc){
    this.muestroImc= true;
  }else{
    this.muestroImc= false;
  }
  return this.muestroImc;
}
  

  calculaImc(unaPersona:Persona):string{
    let calculoAlt = unaPersona.altura*unaPersona.altura;
    let imcCalc = unaPersona.peso/calculoAlt;    
    return `Tu Imc es de ${imcCalc}`; 
  }

  muestroPersona(unapers:Persona):string{
return `Persona  Nombre${unapers.nombre}  peso: ${unapers.peso}  altura: ${unapers.altura} \n`
  }

  @Output()
  eventoHijo = new EventEmitter<string>();
  envioAlPapa(){
this.eventoHijo.emit('Dejar la dieta');
  }

}



