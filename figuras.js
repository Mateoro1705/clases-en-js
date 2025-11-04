class Figura {
    constructor(color) {
        this.color = color;
    };
    area() {
        return 0;
    };
};

class Rectangulo extends Figura {
    constructor(color, base, altura) {
        super(color);
        this.base = base;
        this.altura = altura;
    };
    area() {
        return this.base * this.altura;
    };
};

class Circulo extends Figura {
    constructor(color, radio) {
        super(color);
        this.radio = radio;
    };
    area() {
        return Math.PI * this.radio * this.radio;
    }
}

const figura = new Figura("Amarillo");
const rectangulo = new Rectangulo("Amarillo", 10, 4);
const circulo = new Circulo("Amarillo", 15);


console.log(figura.area());
console.log(rectangulo.area());
console.log(circulo.area());