class Persona {
    nombre: string;
    edad: number;
    ciudad: string;

    constructor(nombre: string, edad: number, ciudad: string) {
        this.nombre = nombre;
        this.edad = edad;
        this.ciudad = ciudad;
    }
    
    imprimirValores(): void {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Edad: ${this.edad}`);
        console.log(`Ciudad: ${this.ciudad}`);
    }
}

let persona1 = new Persona("JuanJo",20,"Medallo");
persona1.imprimirValores();

let persona2 = new Persona("Mariana", 19, "Medallo");
persona2.imprimirValores();


