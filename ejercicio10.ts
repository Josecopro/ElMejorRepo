class Producto {
    nombre: string
    precio: number
    cantidad: number

    constructor(nombre: string, precio: number, cantidad: number) {
        this.nombre = nombre;
        this.precio = precio;
        this.cantidad = cantidad;
    }

    imprimirValores(): void {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Precio: ${this.precio}`);
    }
}

let producto1 = new Producto("Iphone 16 pro", 10,1);

let producto2 = new Producto("Pollo Frisby", 15,5);


let producto3 = new Producto("Termo de temu", 1,10  );

let Productos: Producto[] = [producto1, producto2, producto3];

let valorTotalInventario: number = 0;  

for (let i = 0; i < Productos.length; i++) {
    Productos[i]!.imprimirValores();
    valorTotalInventario += Productos[i]!.precio * Productos[i]!.cantidad; 
}

console.log(`Valor total del inventario: ${valorTotalInventario}`);


