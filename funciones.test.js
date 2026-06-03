// funciones.test.js

const {
  calcularDescuento,
  validarPassword,
  celsiusAFahrenheit,
  esMayorDeEdad,
  generarNombreCompleto
} = require('./funciones');

describe('Ejercicio 1 - calcularDescuento', () => {
  test('debe calcular el descuento correctamente para 1000 con 20%', () => {
    expect(calcularDescuento(1000, 20)).toBe(800);
  });

  test('debe calcular el descuento correctamente para 500 con 10%', () => {
    expect(calcularDescuento(500, 10)).toBe(450);
  });

  test('debe devolver "Porcentaje inválido" si el porcentaje es mayor a 100', () => {
    expect(calcularDescuento(300, 120)).toBe("Porcentaje inválido");
  });

  test('debe devolver "Porcentaje inválido" si el porcentaje es menor a 0', () => {
    expect(calcularDescuento(100, -10)).toBe("Porcentaje inválido");
  });
});

describe('Ejercicio 2 - validarPassword', () => {
  test('debe devolver true si tiene al menos 8 caracteres y un número', () => {
    expect(validarPassword("abc12345")).toBe(true);
  });

  test('debe devolver false si no tiene números', () => {
    expect(validarPassword("abcdefgh")).toBe(false); // Modifiqué el ejemplo a 8 letras para probar bien la regla del número
  });

  test('debe devolver false si tiene menos de 8 caracteres aunque tenga números', () => {
    expect(validarPassword("abc12")).toBe(false);
  });

  test('debe devolver true si son puros números y cumple la longitud', () => {
    expect(validarPassword("12345678")).toBe(true);
  });
});

describe('Ejercicio 3 - celsiusAFahrenheit', () => {
  test('debe convertir 0°C a 32°F', () => {
    expect(celsiusAFahrenheit(0)).toBe(32);
  });

  test('debe convertir 25°C a 77°F', () => {
    expect(celsiusAFahrenheit(25)).toBe(77);
  });

  test('debe convertir -10°C a 14°F', () => {
    expect(celsiusAFahrenheit(-10)).toBe(14);
  });
});

describe('Ejercicio 4 - esMayorDeEdad', () => {
  test('debe devolver true si la edad es exactamente 18', () => {
    expect(esMayorDeEdad(18)).toBe(true);
  });

  test('debe devolver true si la edad es mayor de 18 (ej. 25)', () => {
    expect(esMayorDeEdad(25)).toBe(true);
  });

  test('debe devolver false si la edad es menor de 18 (ej. 16)', () => {
    expect(esMayorDeEdad(16)).toBe(false);
  });
});

describe('Ejercicio 5 - generarNombreCompleto', () => {
  test('debe concatenar "Ana" y "Martínez" con un espacio', () => {
    expect(generarNombreCompleto("Ana", "Martínez")).toBe("Ana Martínez");
  });

  test('debe concatenar "Luis" y "Ramírez" con un espacio', () => {
    expect(generarNombreCompleto("Luis", "Ramírez")).toBe("Luis Ramírez");
  });

  test('debe concatenar correctamente otros valores válidos', () => {
    expect(generarNombreCompleto("Kevin", "Salgado")).toBe("Kevin Salgado");
  });
});