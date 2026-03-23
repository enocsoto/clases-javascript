/**
 * CONDICIONALES EN JAVASCRIPT
 * ---------------------------
 * Introducción breve:
 * Permiten ejecutar código solo cuando se cumple una condición: `if`,
 * `else if`, `else`, operadores ternarios y (con cuidado) `switch`. Es el
 * siguiente paso natural después de variables, tipos y hoisting: ya puedes
 * ramificar el flujo del programa.
 */

console.log('=== 04 — CONDICIONALES ===\n');

// ---------------------------------------------------------------------------
// VALORES "FALSY" Y "TRUTHY" — en `if (x)` se evalúa x como booleano lógico
// ---------------------------------------------------------------------------
// Falsy aproximado: false, 0, '', null, undefined, NaN.
// Todo lo demás se trata como truthy (incluidos objetos y arrays vacíos {}).

const carrito = {
  pan: '1 paquete',
  huevos: '12 unidades',
};

const usuarioJuanFis = {
  nombre: 'Juan',
  apellido: 'Fis',
  edad: 20,
};

// ---------------------------------------------------------------------------
// EJEMPLO 1 — if / else según existencia de nombre (truthy del string)
// ---------------------------------------------------------------------------

if (usuarioJuanFis.nombre) {
  console.log('1) Hay nombre de usuario — condición verdadera.');
} else {
  console.log('1) Sin nombre.');
}

// ---------------------------------------------------------------------------
// EJEMPLO 2 — comprobar una clave del carrito
// ---------------------------------------------------------------------------

if (carrito.huevos) {
  console.log('2) El carrito incluye huevos:', carrito.huevos);
} else {
  console.log('2) No hay huevos en el carrito.');
}

// ---------------------------------------------------------------------------
// EJEMPLO 3 — else if y comparación numérica
// ---------------------------------------------------------------------------

const edad = usuarioJuanFis.edad;
if (edad < 18) {
  console.log('3) Menor de edad');
} else if (edad >= 18 && edad < 65) {
  console.log('3) Adulto');
} else {
  console.log('3) Otra franja');
}

// ---------------------------------------------------------------------------
// OPERADOR TERNARIO — expresión compacta if/else
// ---------------------------------------------------------------------------

const mensaje = carrito.pan ? 'Hay pan' : 'Sin pan';
console.log('4) Ternario:', mensaje);

console.log('\n--- Fin condicionales ---');
