/**
 * HOISTING (ELEVACIÓN DE DECLARACIONES)
 * --------------------------------------
 * Introducción breve:
 * El motor de JavaScript procesa el código en dos fases: primero registra
 * declaraciones (variables y funciones), luego ejecuta. Por eso `function`
 * declaradas con la palabra clave pueden "parecer" usables antes de su línea
 * textual. Con `var` pasa algo parecido pero con valor `undefined` primero.
 * `let` y `const` entran en "zona muerta temporal" (TDZ) hasta su línea: no
 * se puede leer antes sin error.
 *
 * Tema habitual después de tipos y antes de condicionales avanzados.
 */

console.log('=== 03 — HOISTING ===\n');

// ---------------------------------------------------------------------------
// FUNCIONES DECLARADAS — el nombre completo se eleva (se puede invocar arriba)
// ---------------------------------------------------------------------------

saludar();

function saludar() {
  console.log('1) Función declarada: se puede llamar antes en el archivo.');
}

// ---------------------------------------------------------------------------
// `var` — se eleva el nombre; valor inicial undefined hasta la asignación
// ---------------------------------------------------------------------------

console.log('2) var antes de asignar:', nombreVar); // undefined (no ReferenceError)
var nombreVar = 'Juan';
console.log('   después:', nombreVar);

// ---------------------------------------------------------------------------
// `let` / `const` — NO usar antes de la línea de declaración (TDZ)
// ---------------------------------------------------------------------------
// Descomenta las dos líneas siguientes para ver ReferenceError en consola:
// console.log(noExisteAun);
// let noExisteAun = 'error';

let apellido = 'Pérez';
console.log('3) let en orden normal:', apellido);

console.log('\n--- Fin hoisting ---');
