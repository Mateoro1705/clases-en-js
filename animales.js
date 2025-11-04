class Animal {
    constructor(nombre, edad) {
        this.nombre = nombre;
        this.edad = edad;
    }
    emitirSonido() {
        return `Nohay animal seleccionado`;
    };
};

class Perro extends Animal {
    constructor(nombre, edad) {
        super(nombre, edad);
    }
    emitirSonido() {
        return `Guau, guau`;
    };
};

class Gato extends Animal {
    constructor(nombre, edad) {
        super(nombre, edad);
    };
    emitirSonido() {
        return `Miau, Miua`;
    }
};


const perro = new Perro("hidraulico", 15);
const gato = new Gato("hidraulico", 15);

console.log(perro.emitirSonido());
console.log(gato.emitirSonido());



