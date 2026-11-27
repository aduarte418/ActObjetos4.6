// Crear clase cajaFuerte
class CajaFuerte {
    // Propiedad privada para almacenar el código secreto
    #codigo;

    // Constructor
    constructor(propietario, codigoInicial) {
        this.propietario = propietario;
        this.#codigo = codigoInicial;
    }

    // Método para ver el código secreto
    verCodigo() {
        return this.#codigo;
    }

    // Método para cambiar el código secreto
    cambiarCodigo(nuevoCodigo) {
        // Validar para que tenga exactamente 4 dígitos numéricos
        if (Number.isInteger(nuevoCodigo) && nuevoCodigo >= 1000 && nuevoCodigo <= 9999) {
            this.#codigo = nuevoCodigo;
        } else {
            console.log("El código debe tener 4 dígitos.");
        }
    }
}

// Crear objeto miCaja con propiedades Ana y 1234 + mostrarlo
const miCaja = new CajaFuerte("Ana", 1234);
console.log("Código inicial:", miCaja.verCodigo());

// Cambiar el código secreto de miCaja a 5678 + mostrarlo
miCaja.cambiarCodigo(5678);
console.log("Código actualizado:", miCaja.verCodigo());

// Intento de acceso directo a la propiedad privada #codigo
try {
    eval("miCaja.#codigo");
} catch (error) {
    console.log("Acceso directo bloqueado con éxito:", error.message);
}




