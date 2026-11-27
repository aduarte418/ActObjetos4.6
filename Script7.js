// Clase Base
class Vehicle {
    constructor(nombre) {
        this.nombre = nombre;
    }

    // Método move
    move() {
        console.log(`${this.nombre} se está moviendo`);
    }
}

// Clase Hija con Herencia
class Car extends Vehicle {
    constructor(nombre, model) {
        super(nombre);
        this.model = model;
    }

    // Sobrescritura de método move
    move() {
        console.log(`${this.nombre} is Rolling out!`);
    }

    // Método info
    info() {
        console.log(`Nombre: ${this.nombre}, Modelo: ${this.model}`);
    }
}

// Instancia myCar de la clase Car
const myCar = new Car("Toyota", "BZ4X");

// Llamadas a métodos de la clase myCar
myCar.move();
myCar.info();
