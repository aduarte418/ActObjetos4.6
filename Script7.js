// Clase Base
class Vehicle {
    constructor(name) {
        this.name = name;
    }

    // Método move
    move() {
        console.log(`${this.name} se está moviendo`);
    }
}

// Clase Hija con Herencia
class Car extends Vehicle {
    constructor(name, model) {
        super(name);
        this.model = model;
    }

    // Sobrescritura de método move
    move() {
        console.log(`${this.name} is Rolling out!`);
    }

    // Método info
    info() {
        console.log(`Name: ${this.name}, Model: ${this.model}`);
    }
}

// Instancia myCar de la clase Car
const myCar = new Car("Toyota", "BZ4X");

// Llamadas a métodos de la clase myCar
myCar.move();
myCar.info();
