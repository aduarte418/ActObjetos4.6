// Crear Símbolo id que será clave de un objeto
const id = Symbol("id");

// Crear objeto empleado que contiene clave Symbol
const empleado = {
    nombre: "Antonio",
    [id]: 101
};

// Intento de acceso mediante bucle for...in (muestra "nombre")
console.log("Propiedades con for...in:");
for (let clave in empleado) {
    console.log(clave);
}

// Comprobación
// Al id se accede al hacerlo directamente a la referencia del símbolo
console.log("Acceso directo al Symbol:", empleado[id]);
