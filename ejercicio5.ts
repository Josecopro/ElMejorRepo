let Numeritos: number[] = [7,5,6,2,11,2,4,565,4,45];

let total: number = 0;
for (let i = 0; i < Numeritos.length; i++) {

    total += Numeritos[i] ?? 0;
    
}
let promedio = total / Numeritos.length;
console.log(`Suma de los números: ${total}`);
console.log(`Promedio de los números: ${promedio}`);