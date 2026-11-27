// Objeto usuario (1)
const usuario1 = {
    nombre: "Carlos",
    edad: 30,
    email: "carlos@example.com"
};

// Copia por referencia (2)
const usuario2 = usuario1;

// Modificar una propiedad, en este caso la edad
usuario2.edad = 35;

// Mostrar edad de ambos para comprobar que al cambiar uno cambia el otro
console.log("Referencia - usuario1.edad:", usuario1.edad);
console.log("Referencia - usuario2.edad:", usuario2.edad);

// Clonación superficial del objeto 1 con Object.assign
const clonUsuario = Object.assign({}, usuario1);
clonUsuario.nombre = "Laura";

// Mostrar ambos objetos para comprobar que el clon no modifica el original
console.log("Original (usuario1):", usuario1);
console.log("Clon (clonUsuario):", clonUsuario);
