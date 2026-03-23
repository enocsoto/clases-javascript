/**
 * TIPOS DE DATOS EN JAVASCRIPT
 * ----------------------------
 * Introducción breve:
 * JavaScript tiene tipos dinámicos: el mismo identificador puede apuntar
 * a un string y luego a un número. Los primitivos son inmutables; los
 * objetos y arrays son valores por referencia. Este tema suele ir justo
 * después de variables en un curso.
 */

console.log('=== 02 — TIPOS PRIMITIVOS Y ESTRUCTURAS ===\n');

// ═══════════════════════════════════════════════════════════════════════════
// 1) STRING — texto entre '', "" o `` (template literals con ${ })
// ═══════════════════════════════════════════════════════════════════════════

let nombre = 'Laura';
let saludar = `Hola, ${nombre}`;
nombre = 40; // el lenguaje permite cambiar de "tipo" de valor
console.log('1) Template literal + reasignación numérica:', saludar, '| nombre ahora:', nombre);

// ═══════════════════════════════════════════════════════════════════════════
// 2) NUMBER — enteros, decimales, Infinity, separadores numéricos _
// ═══════════════════════════════════════════════════════════════════════════

let edad = 30;
let decimal = 3.14;
let negativo = -5;
let infinito = Infinity;
let grande = 600_000_000;
console.log('2) number:', edad, decimal, negativo, grande, infinito);

// ═══════════════════════════════════════════════════════════════════════════
// 3) BOOLEAN — resultado de comparaciones y condiciones lógicas
// ═══════════════════════════════════════════════════════════════════════════

const ok = true;
const no = false;
const numeroPositivo = 5;
const numeroNegativo = -10;
const diferencia = numeroPositivo > numeroNegativo;
console.log('3) boolean / comparación:', ok, no, diferencia);

// ═══════════════════════════════════════════════════════════════════════════
// 4) UNDEFINED Y NULL — ausencia de valor (con matices distintos)
// ═══════════════════════════════════════════════════════════════════════════
// `undefined`: variable declarada sin asignar, o propiedad inexistente.
// `null`: asignación explícita de "sin valor" (a veces por convención).

let sinInicializar;
console.log('4a) undefined:', sinInicializar);

let historia = null;
console.log('4b) null asignado:', historia);

// ═══════════════════════════════════════════════════════════════════════════
// 5) OBJETO LITERAL — agrupa propiedades; puede incluir métodos
// ═══════════════════════════════════════════════════════════════════════════

let usuarioJuanFis = {
  nombre: 'Juan',
  apellido: 'Fis',
  edad: 20,
  saludar() {
    console.log(
      `Hola, soy ${this.nombre} ${this.apellido} y tengo ${this.edad} años.`
    );
  },
};

usuarioJuanFis.saludar();

// ═══════════════════════════════════════════════════════════════════════════
// 6) ARRAY — lista ordenada; índices numéricos desde 0
// ═══════════════════════════════════════════════════════════════════════════

let numeros = [1, 2, 3, 4, 5, '5', true];
let frutas = ['manzana', 'banana', 'naranja'];
let usuarios = [usuarioJuanFis];
console.log('6) arrays — longitud numeros:', numeros.length, '| frutas[0]:', frutas[0]);
console.log('   usuarios en array:', usuarios.length);

console.log('\n--- Fin tipos ---');
