class Empleado {
    constructor(nombre, edad, salarioBase) {
        this.nombre = nombre;
        this.edad = edad;
        this.salarioBase = salarioBase;
    };
    calcularSalario() {
        console.log(`el salario del empleado es: ${this.salarioBase}`);
    };
};

class Gerente extends Empleado {
    constructor(nombre, edad, salarioBase, bonificacion) {
        super(nombre, edad, salarioBase);
        this.bonificacion = bonificacion;
    };
    calcularSalario() {
        const salarioTotal = this.salarioBase + this.bonificacion;
        console.log(`El salario del gerente es: ${salarioTotal}`)
    };
};

class Desarrollador extends Empleado {
    constructor(nombre, edad, salarioBase, lenguaje) {
        super(nombre, edad, salarioBase);
        this.lenguaje = lenguaje;
    };
    calcularSalario() {
        console.log(`el salario del desarrollador es: ${this.salarioBase}`);
    };
};


const empleado = new Empleado("Carlos", 30, 1400);
const gerente = new Gerente("Carlos", 30, 1400, 400);
const desarrollador = new Desarrollador("Carlos", 30, 2000, "Java");


empleado.calcularSalario();
gerente.calcularSalario();
desarrollador.calcularSalario();