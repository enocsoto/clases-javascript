/**
 * FUNDAMENTOS: VARIABLES Y DECLARACIONES (JavaScript moderno)
 * -------------------------------------------------------------
 * Introducción breve:
 * Antes de tipos y lógica, conviene dominar cómo se guardan valores en
 * memoria: nombres (`let`, `const`), reasignación y alcance de bloque.
 * Este archivo es el punto de partida típico de un curso de JavaScript.
 */

console.log('=== 01 — FUNDAMENTOS (let / const) ===\n');

// ---------------------------------------------------------------------------
// QUÉ ES UNA VARIABLE
// ---------------------------------------------------------------------------
// Es un identificador (nombre) que apunta a un valor en memoria. Con `let`
// puedes cambiar a qué valor apunta; con `const` la vinculación del nombre
// no se puede reasignar (pero el contenido de un objeto sí puede mutarse).

// ---------------------------------------------------------------------------
// `let` — reasignable, alcance de bloque { }
// ---------------------------------------------------------------------------
// Úsala cuando el valor va a cambiar a lo largo del programa.

let nombre = 'juanfis';
nombre = 'Laura';
console.log('1) let reasignado:', nombre);

// ---------------------------------------------------------------------------
// `const` — no reasignar el identificador (preferido por defecto)
// ---------------------------------------------------------------------------
// Si no vas a reasignar el nombre, `const` evita errores accidentales.

const curso = 'JavaScript';
console.log('2) const:', curso);

// ---------------------------------------------------------------------------
// EJEMPLO — tabla en consola (útil para depurar objetos)
// ---------------------------------------------------------------------------

console.log('\n3) console.table con un objeto:');
console.table({ nombre, curso });

console.log('\n--- Fin fundamentos ---');
