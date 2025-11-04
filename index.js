class Vehiculo {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;

    }
    obtenerDetalles() {
        console.log(`el vehiculo ${this.marca} del modelo ${this.modelo} del año ${this.año}`);
    }
}

class Coche extends Vehiculo {
    constructor(marca, modelo, año, numeroPuertas) {
        // el super se utiliza para traer la clase padre o sea caracteristicas
        super(marca, modelo, año)
        this.numeroPuertas = numeroPuertas
    }
    obtenerDetalles() {
        console.log(`el coche ${this.marca} tiene ${this.numeroPuertas} puertas`);
    }
}

class Moto extends Vehiculo {
    constructor(marca, modelo, año, cilindrada) {
        super(marca, modelo, año)
        this.cilindrada = cilindrada;
    }
    obtenerDetalles() {
        console.log(`la moto de marca ${this.marca} tiene una cilindrada ${this.cilindrada}`);
    }
}


const vehiculo = new Vehiculo("Toyota", "GR", 2022);
const coche = new Coche("Toyota", "Corolla", 2022, 4);
const moto = new Moto("Yamaha", "MT-07", 2021, 689);

// Mostrar resultados

vehiculo.obtenerDetalles();
coche.obtenerDetalles();
moto.obtenerDetalles();



