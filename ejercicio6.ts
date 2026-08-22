let Numeritos: number[] = [7,5,6,2,11,2,4,565,4,45];

let total: number = 0;
for (let i = 0; i < Numeritos.length; i++) {

    if (Numeritos[i] ?? 0 > 50){
        console.log(`El número ${Numeritos[i]} es mayor a 50`);
    }
    
}
