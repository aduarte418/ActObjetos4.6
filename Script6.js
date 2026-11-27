// Crear objeto cuentaBancaria con saldo
const cuentaBancaria = {
    saldo: 1000,
    // Conversión de objeto a valor primitivo mediante método toString
    toString() {
        return `Saldo: ${this.saldo} €`;
    }
};

// Log para mostrar resultado de convertir a string
console.log(cuentaBancaria.toString());
