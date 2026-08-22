let numeritosAleatorios: () => number[] = () => { 
    
    let arr: number[] = [];
    for (let i = 0; i < 10; i++) {
        arr.push(Math.floor(Math.random() * 100));
    }
    return arr;
};


let numerossumados: number[] = numeritosAleatorios();
let suma: number = numerossumados.reduce((acc, curr) => acc + curr, 0);
console.log(`Suma de los números aleatorios: ${suma}`);
