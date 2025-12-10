export class Persona {
    nombre: string;
    peso: number;
    altura: number;

    constructor(nombre: string, peso: number, altura: number) {
        this.nombre = nombre;
        this.peso = peso;
        this.altura = altura;
    }

    calcularImc() : number {
        return this.peso / (this.altura * this.altura)
    }
}

export const PERSONAS = [
    new Persona("Anaya",57,1.80),
    new Persona("Frank",60,1.67),
    new Persona("Marcos",80,1.90),
    new Persona("Laura",40,1.20),
    new Persona("Guiniver",120,1.60),
    new Persona("Valverde",130,2.17),
];