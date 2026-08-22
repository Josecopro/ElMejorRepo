// Imprimir el nombre de los estudiantes que tiene promedio mayor a 3.5

//Crear un array de estudiantes donde cada estudiante tiene nombre, semestre y un array de materias (cada materia tiene nombre, nota). Calcular el promedio de cada estudiante y el promedio de todos los estudiantes.




class Estudiante {
    nombre: string;
    semestre: number;

    constructor(nombre: string, semestre: number) {
        this.nombre = nombre;
        this.semestre = semestre;
    }
    
    imprimirValores(): void {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Semestre: ${this.semestre}`);
    }
}

class Materia {
    nombre: string;
    nota: number;

    constructor(nombre: string, nota: number) {
        this.nombre = nombre;
        this.nota = nota;
    }
    
    imprimirValores(): void {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Nota: ${this.nota}`);
    }
}


let estudiante1 = new Estudiante("JuanJo", 5);
estudiante1.imprimirValores();

let estudiante2 = new Estudiante("Mariana", 3);
estudiante2.imprimirValores();


let DesarrolloWebJuanJo = new Materia("Desarrollo Web", 4.5);
let FisicaJuanJo = new Materia("Fisica", 5.0);
let MatematicasJuanJo = new Materia("Matematicas", 4.99);

let DesarrolloWebMariana = new Materia("Desarrollo Web", 4.0);
let FisicaMariana = new Materia("Fisica", 4.5);
let MatematicasMariana = new Materia("Matematicas", 4.99);

let materiasJuanJo: Materia[] = [DesarrolloWebJuanJo, FisicaJuanJo, MatematicasJuanJo];
let materiasMariana: Materia[] = [DesarrolloWebMariana, FisicaMariana, MatematicasMariana];

let estudiantes: Estudiante[] = [estudiante1, estudiante2];
let materias: Materia[][] = [materiasJuanJo, materiasMariana];

for (let i = 0; i < estudiantes.length; i++) {
    let totalNotas: number = 0;
    for (let j = 0; j < materias[i]!.length; j++) {
        totalNotas += materias[i]![j]!.nota;
    }
    let promedioEstudiante = totalNotas / materias[i]!.length;
    console.log(`El promedio de ${estudiantes[i]!.nombre} es: ${promedioEstudiante}`);
}

let totalPromedios: number = 0;
for (let i = 0; i < estudiantes.length; i++) {
    let totalNotas: number = 0;
    for (let j = 0; j < materias[i]!.length; j++) {
        totalNotas += materias[i]![j]!.nota;
    }
    let promedioEstudiante = totalNotas / materias[i]!.length;
    totalPromedios += promedioEstudiante;
}
let promedioGeneral = totalPromedios / estudiantes.length;
console.log(`El promedio general de todos los estudiantes es: ${promedioGeneral}`);


let EstudiantesConBuenPromedio: string[] = [];

for (let i = 0; i < estudiantes.length; i++) {
    let totalNotas: number = 0;
    for (let j = 0; j < materias[i]!.length; j++) {
        totalNotas += materias[i]![j]!.nota;
    }
    let promedioEstudiante = totalNotas / materias[i]!.length;
    if (promedioEstudiante > 3.5) {
        EstudiantesConBuenPromedio.push(estudiantes[i]!.nombre);
    }
}

console.log(`Estudiantes con promedio mayor a 3.5: ${EstudiantesConBuenPromedio.join(", ")}`);

