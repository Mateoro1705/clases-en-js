class Producto {
    constructor(nombre, precio, marca) {
        this.nombre = nombre;
        this.precio = precio;
        this.marca = marca;
    };

    descripcion() {
        return `El producto es ${this.nombre} de la marca ${this.marca} con un precio de ${this.precio}`;
    };
};

class Telefono extends Producto {
    constructor(nombre, precio, marca, almacenamiento, ram) {
        super(nombre, precio, marca);
        this.almacenamiento = almacenamiento;
        this.ram = ram;
    };
    descripcion() {
        return `${super.descripcion()}, con almacenamiento de ${this.almacenamiento} y RAM de ${this.ram}`;
    };
};

class Laptop extends Producto {
    constructor(nombre, precio, marca, procesador, pulgadas) {
        super(nombre, precio, marca, procesador, pulgadas);
        this.procesador = procesador;
        this.pulgadas = pulgadas;
    };
    descripcion() {
        return `${super.descripcion()}, con procesador ${this.procesador} y pantalla de ${this.pulgadas} pulgadas`;
    };
};


const producto = new Producto("nitro 5", 1900, "Acer");
const telefono = new Telefono("XZ3", 2000, "Sony", "1TB", 8);
const laptop = new Laptop("nitro 5", 2000, "Acer", "Intel i5", 15.6);




console.log(producto.descripcion());
console.log(telefono.descripcion());
console.log(laptop.descripcion());