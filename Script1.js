// Objeto Persona
const persona = {
    nombre: "Ana",
    edad: 28,
    trabajo: "Ingeniera"
};

// Mostrar por log tras acceder con notación de punto
console.log(persona.nombre);
console.log(persona.edad);

// Añadir propiedad "pais" y eliminar propiedad "trabajo"
persona.pais = "España";
delete persona.trabajo;

// Mostrar objeto modificado
console.log(persona);

// Acceder a propiedad por notación de corchetes
console.log(persona["edad"]);
