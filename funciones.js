// funciones.js

// Ejercicio 1 — Calculadora de descuento
function calcularDescuento(precio, porcentaje) {
  if (porcentaje < 0 || porcentaje > 100) {
    return "Porcentaje inválido";
  }
  const descuento = precio * (porcentaje / 100);
  return precio - descuento;
}

// Ejercicio 2 — Validación de contraseña
function validarPassword(password) {
  if (password.length < 8) {
    return false;
  }
  // Expresión regular para verificar si hay al menos un número
  const contieneNumero = /\d/.test(password);
  return contieneNumero;
}

// Ejercicio 3 — Conversor de temperatura
function celsiusAFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

// Ejercicio 4 — Verificador de mayoría de edad
function esMayorDeEdad(edad) {
  return edad >= 18;
}

// Ejercicio 5 — Generador de nombre completo
function generarNombreCompleto(nombre, apellido) {
  return `${nombre} ${apellido}`;
}

// Exportamos todas las funciones para poder testearlas
module.exports = {
  calcularDescuento,
  validarPassword,
  celsiusAFahrenheit,
  esMayorDeEdad,
  generarNombreCompleto
};