/**
 * CICLOS (BUCLES) EN JAVASCRIPT
 * -----------------------------
 * Introducción breve:
 * Repiten un bloque de código mientras se cumpla una condición o mientras
 * haya elementos que recorrer. Tras condicionales, son la herramienta para
 * procesar listas, contadores y menús. En un curso suelen enseñarse `for`,
 * `while` y luego `for...of` sobre arrays.
 */

console.log('=== 05 — CICLOS ===\n');

const numbers = [1, 2, 3, 4, 5];

// ═══════════════════════════════════════════════════════════════════════════
// 1) for — índice explícito; control total de inicio, condición y paso
// ═══════════════════════════════════════════════════════════════════════════

console.log('1) for clásico (empezando en índice 1 en este ejemplo):');
for (let index = 1; index < numbers.length; index++) {
  const element = numbers[index];
  console.log('   índice', index, '→', element);
}

// ═══════════════════════════════════════════════════════════════════════════
// 2) for — recorrer todo el array desde 0 (patrón más habitual)
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n2) for desde 0 hasta length-1:');
for (let i = 0; i < numbers.length; i++) {
  console.log('   ', numbers[i]);
}

// ═══════════════════════════════════════════════════════════════════════════
// 3) for...of — valores del iterable (legible para arrays)
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n3) for...of (solo valores):');
for (const n of numbers) {
  console.log('   ', n);
}

// ═══════════════════════════════════════════════════════════════════════════
// 4) while — repite mientras la condición sea verdadera
// ═══════════════════════════════════════════════════════════════════════════

console.log('\n4) while:');
let j = 0;
while (j < 3) {
  console.log('   j =', j);
  j++;
}

// ═══════════════════════════════════════════════════════════════════════════
// NOTA — otros temas relacionados (suelen verse después)
// ═══════════════════════════════════════════════════════════════════════════
// - for...in: itera claves enumerables (objetos; en arrays, índices como string).
// - Array.prototype.forEach, map, filter: estilo funcional sobre arrays.

console.log('\n--- Fin ciclos ---');
