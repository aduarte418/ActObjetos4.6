// Constructor de Car con this
function Car(name, model, year) {
    this.name = name;
    this.model = model;
    this.year = year;
}

// Crear una instancia y asignar propiedades
const myCar = new Car("Toyota", "Supra", 1993);

// Mostrar propiedades de mi coche
console.log(myCar);

//Mostrar propiedades por separado para comprobar
console.log(myCar.name);
console.log(myCar.model);
console.log(myCar.year);
