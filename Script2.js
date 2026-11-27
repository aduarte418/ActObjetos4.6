// Objeto Persona
const persona = {
    nombre: "Ana",
    edad: 28,
    trabajo: "Ingeniera"
};

// Comprobar existencia de propiedades usando forEach
let existeNombre = false;
let existeApellido = false;

Object.keys(persona).forEach(clave => {
    if (clave === "nombre") existeNombre = true;
    if (clave === "apellido") existeApellido = true;
});

console.log("¿Existe nombre?:", existeNombre);
console.log("¿Existe apellido?:", existeApellido);

// Recorrer propiedades imprimiendo claves y valores
Object.entries(persona).forEach(([clave, valor]) => {
    console.log(`Clave: ${clave}, Valor: ${valor}`);
});
