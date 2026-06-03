# Ejercicios Básicos de Pruebas Unitarias con Jest

Este proyecto contiene una serie de ejercicios prácticos para comprender y aplicar pruebas unitarias en JavaScript utilizando el framework **Jest**. 

---

## 🛠️ Descripción de Funciones

El archivo `funciones.js` contiene cinco funciones de utilidad general:

1. **`calcularDescuento(precio, porcentaje)`**: Aplica un porcentaje de descuento a un precio base. Incluye validación para evitar porcentajes ilógicos (menores a 0 o mayores a 100).
2. **`validarPassword(password)`**: Verifica que una cadena de texto cumpla con criterios de seguridad básicos (mínimo 8 caracteres y al menos un dígito numérico).
3. **`celsiusAFahrenheit(celsius)`**: Convierte una medida de temperatura de grados Celsius a grados Fahrenheit utilizando la fórmula estándar.
4. **`esMayorDeEdad(edad)`**: Evalúa un número entero para determinar si representa la mayoría de edad legal (18 años o más).
5. **`generarNombreCompleto(nombre, apellido)`**: Concatena dos cadenas de texto con un espacio intermedio para formar un nombre completo.

---

## ✅ Documentación de Pruebas Unitarias

El archivo `funciones.test.js` utiliza Jest para validar el comportamiento de las funciones bajo diferentes escenarios.

### Ejercicio 1: Calculadora de descuento
* **Qué valida:** El cálculo aritmético del descuento y la restricción de límites del porcentaje.
* **Casos de prueba y resultados esperados:**
  * Precio 1000, 20% -> Espera: `800`
  * Precio 500, 10% -> Espera: `450`
  * Precio 300, 120% (Límite superior) -> Espera: `"Porcentaje inválido"`
  * Precio 100, -10% (Límite inferior) -> Espera: `"Porcentaje inválido"`

### Ejercicio 2: Validación de contraseña
* **Qué valida:** La longitud mínima de la cadena y el uso de expresiones regulares para detectar números.
* **Casos de prueba y resultados esperados:**
  * `"abc12345"` (Cumple todo) -> Espera: `true`
  * `"abcdefgh"` (Falta número) -> Espera: `false`
  * `"abc12"` (Falta longitud) -> Espera: `false`
  * `"12345678"` (Puros números, longitud correcta) -> Espera: `true`

### Ejercicio 3: Conversor de temperatura
* **Qué valida:** La correcta aplicación de la precedencia de operadores en la fórmula matemática.
* **Casos de prueba y resultados esperados:**
  * `0` °C -> Espera: `32`
  * `25` °C -> Espera: `77`
  * `-10` °C -> Espera: `14`

### Ejercicio 4: Verificador de mayoría de edad
* **Qué valida:** El uso correcto del operador relacional mayor o igual que (`>=`).
* **Casos de prueba y resultados esperados:**
  * `18` (Caso límite exacto) -> Espera: `true`
  * `25` (Mayor) -> Espera: `true`
  * `16` (Menor) -> Espera: `false`

### Ejercicio 5: Generador de nombre completo
* **Qué valida:** La interpolación correcta de variables y el espaciado.
* **Casos de prueba y resultados esperados:**
  * `"Ana"`, `"Martínez"` -> Espera: `"Ana Martínez"`
  * `"Luis"`, `"Ramírez"` -> Espera: `"Luis Ramírez"`

---

## 🚧 Problemas encontrados durante el desarrollo

Durante la configuración y ejecución de este proyecto, se abordaron los siguientes retos técnicos:

* **Configuración del entorno de ejecución local:** Fue necesario inicializar el proyecto con `npm init -y` para generar el `package.json` y poder instalar Jest como dependencia de desarrollo en el entorno.
* **Enrutamiento del script de pruebas:** Se tuvo que modificar el apartado de `scripts` en el `package.json` para que el comando `npm test` ejecutara correctamente el binario de Jest.
* **Control de versiones y archivos pesados:** Se identificó la necesidad de implementar un archivo `.gitignore` para excluir el directorio `node_modules/` (por su gran peso generado tras la instalación de dependencias) y la carpeta `coverage/`, asegurando así un control de versiones limpio y eficiente.