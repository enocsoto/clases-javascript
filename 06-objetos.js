/**
 * OBJETOS EN JAVASCRIPT (ES2015+)
 * -------------------------------
 * Introducción breve:
 * Un objeto es una colección de pares clave-valor. Las claves son strings
 * (o Symbol); los valores pueden ser cualquier tipo: números, strings,
 * funciones (entonces son "métodos"), otros objetos, arrays, etc.
 * Los objetos permiten modelar entidades del mundo real (usuario, producto)
 * o agrupar datos y comportamiento en un solo lugar.
 *
 * En un curso típico, los objetos van después de variables, tipos,
 * condicionales y ciclos — ya puedes agrupar datos relacionados.
 */

const celular = {
  nombre: 'iPhone 14 Pro Max',
  almacenamiento: '256gb',
};

console.log('=== 06 — OBJETOS: definición y uso ===\n');

// ---------------------------------------------------------------------------
// QUÉ ES UN OBJETO
// ---------------------------------------------------------------------------
// Es un valor referenciado: si copias la variable, copias la referencia al
// mismo objeto (salvo que clones de forma explícita).


// ---------------------------------------------------------------------------
// CÓMO SE DECLARAN (formas habituales)
// ---------------------------------------------------------------------------
// 1) Literal de objeto { } — la más usada
// 2) new Object() o new TuConstructor() — cuando usas funciones constructoras
// 3) Object.create(proto) — herencia directa de un prototipo (tema avanzado)

// ---------------------------------------------------------------------------
// QUÉ CONTIENEN
// ---------------------------------------------------------------------------
// - Propiedades de datos (valores)
// - Métodos (propiedades cuyo valor es una función)
// - En ES2015+, getters/setters (get nombre() { ... })
// - Símbolos como claves (opcional, para claves únicas)

// ---------------------------------------------------------------------------
// CÓMO SE USAN
// ---------------------------------------------------------------------------
// - Punto: objeto.propiedad
// - Corchetes: objeto["propiedad"] (útil si la clave viene en una variable)
// - Desestructuración: const { a, b } = objeto
const { nombre, almacenamiento: almacenamientoCelular } = celular;
console.log(nombre, almacenamientoCelular);

// - Spread: { ...objeto, nueva: 1 } para copiar o mezclar (ES2018 útil para objetos)

// ═══════════════════════════════════════════════════════════════════════════
// EJEMPLO 1 — Usuario con datos y método (objeto literal)
// ═══════════════════════════════════════════════════════════════════════════

const usuario1 = {
  nombre: 'Ana',
  edad: 28,
  activo: true,
  // Método abreviado: `this` apunta al objeto. Con flecha =>, `this` no sería el objeto.
  saludar() {
    return `Hola, soy ${this.nombre}`;
  },
};

console.log('1) Objeto literal — acceso con punto y corchetes:');
console.log(usuario1.nombre, usuario1['edad']);
console.log(usuario1.saludar());

// Añadir o cambiar propiedades después de crear el objeto
usuario1.ultimoAcceso = '2025-03-23';
console.log('Propiedad añadida:', usuario1.ultimoAcceso);

// ═══════════════════════════════════════════════════════════════════════════
// EJEMPLO 2 — Catálogo: objetos anidados y desestructuración
// ═══════════════════════════════════════════════════════════════════════════

const producto = {
  id: 'SKU-001',
  nombre: 'Teclado',
  precio: 49.99,
  especificaciones: {
    marca: 'Genérica',
    conexion: 'USB-C',
  },
};
const producto2 = {
  id: 'SKU-002',
  nombre: 'Mouse',
  precio: 29.99,
  especificaciones: {
    marca: 'Genérica',
    conexion: 'USB-C',
  },
};

// Desestructuración en variable: extraer anidado en una sola línea
const {
  id,
  precio,
  especificaciones: { marca },
} = producto;
console.log('Desestructuración suelta — id, precio, marca:', id, precio, marca);

// Parámetro desestructurado: renombrar `nombre` → `nombreProducto` para evitar choque de nombres
function mostrarPrecio({ nombre: nombreProducto, precio: precioProd, especificaciones: { marca: m } }) {
  console.log(`2) ${nombreProducto} (${m}): ${precioProd} €`);
}

mostrarPrecio(producto);
mostrarPrecio(producto2);

// Copia superficial con spread (nuevo objeto, primer nivel independiente)
const productoOferta = { ...producto, precio: 39.99, id: 'SKU-002' };
console.log('Original precio:', producto.precio, '| Oferta:', productoOferta.precio);

// Iterar claves propias del objeto
console.log('Claves del producto:', Object.keys(producto));

console.log('\n--- Fin objetos ---');
