// Encontrar el producto con mayor precio del array e imprimirlo

class Producto {
    nombre: string
    precio: number

    constructor(nombre: string, precio: number) {
        this.nombre = nombre;
        this.precio = precio;
    }

    imprimirValores(): void {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Precio: ${this.precio}`);
    }
}

let producto1 = new Producto("Iphone 16 pro", 10);

let producto2 = new Producto("Pollo Frisby", 15);


let producto3 = new Producto("Termo de temu", 1);

let Productos: Producto[] = [producto1, producto2, producto3];

for (let i = 0; i < Productos.length; i++) {
    Productos[i]!.imprimirValores();
}




let productoMayorPrecio: Producto | null = null;
for (let i = 0; i < Productos.length; i++) {
    if (productoMayorPrecio === null || Productos[i]!.precio > productoMayorPrecio.precio) {
        productoMayorPrecio = Productos[i]!;
    }
}
productoMayorPrecio!.imprimirValores();
