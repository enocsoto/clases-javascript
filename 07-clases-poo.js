/**
 * CLASES, HERENCIA, POLIMORFISMO Y static EN JAVASCRIPT
 * ----------------------------------------------------
 * Introducción breve:
 * A partir de ECMAScript 2015 (ES6) existe la sintaxis `class` como azúcar
 * sintáctico sobre el sistema de prototipos que ya tenía JavaScript. No es
 * un nuevo modelo de herencia distinto: sigue siendo prototipos por debajo.
 * Las clases agrupan constructor, métodos de instancia y métodos estáticos
 * de forma clara y cercana a otros lenguajes orientados a objetos.
 *
 * Nota sobre "ES7": las clases y `static` son de ES2015; en entornos modernos
 * (Node o navegadores actuales) puedes usarlas sin problema.
 *
 * En un curso típico este tema va después de objetos literales: primero
 * agrupas datos con `{ }`, luego la sintaxis `class` para plantillas
 * reutilizables y herencia.
 */

console.log('=== 07 — CLASES Y POO EN JAVASCRIPT ===\n');

// ═══════════════════════════════════════════════════════════════════════════
// 1) CLASES — plantilla para crear objetos con estado y comportamiento
// ═══════════════════════════════════════════════════════════════════════════

// --- Ejemplo 1.1: clase simple con constructor y método de instancia --------

class Rectangulo {
  // clases las propiedades se definen en el constructor
  // las propiedades se definen en el constructor y se asignan a la instancia
  constructor(ancho, alto) {
    // porque se coloca un guion bajo delante de la propiedad?
    // para indicar que la propiedad es privada y no se puede acceder directamente
    // es una convención para indicar que la propiedad es privada
    this._ancho = ancho; // las vaiables en las clases se denominan propiedades
    this._alto = alto; 
  }
  //setter y getter
  // set y get son metodos que se usan para asignar y obtener el valor de una propiedad
  // set es para asignar el valor de la propiedad
  set ancho(valor) {
    this._ancho = valor;
  }
  // get es para obtener el valor de la propiedad
  get ancho() {
    return this._ancho;
  }

  area() { // funciones en una clase se denominan metodos
    // this.ancho y this.alto son las propiedades de la instancia
    return this._ancho * this._alto;
  }
}

const r1 = new Rectangulo(4, 5); // creacion de una instancia de la clase Rectangulo
console.log('1.1) Rectángulo área:', r1.area());

// --- Ejemplo 1.2: clase con getter (útil para valores derivados) ------------

class Temperatura {
  constructor(celsius) {
    this.celsius = celsius;
  }

  // Getter: sintaxis obligatoria get nombre() { return ... } — no se usa =>
  get fahrenheit() {
    return this.celsius * (9 / 5) + 32;
  }
}

const t = new Temperatura(0);
console.log('1.2) 0°C en Fahrenheit:', t.fahrenheit);

// ═══════════════════════════════════════════════════════════════════════════
// 2) HERENCIA — `extends` y `super`
// ═══════════════════════════════════════════════════════════════════════════
//
// ¿Qué es? Una relación "es un / es un tipo de": Perro ES UN Animal. La clase
// hija reutiliza y amplía lo que ya define la clase padre sin copiar y pegar
// todo el código.
//
// ¿Para qué sirve? Para no repetir lógica común (constructor, métodos
// compartidos), modelar especializaciones (Animal genérico → Perro concreto) y
// mantener un solo lugar donde cambiar el comportamiento base.
//
// ¿Qué se hereda en JavaScript? Lo que define el padre en su prototipo:
// métodos de instancia como `hablar()` o `getUrl()`. Las propiedades de cada
// objeto (`this.nombre`, `this.url`) NO se "copian solas": las crea el
// constructor — por eso en la hija llamas `super(...)` al constructor del
// padre para que deje listo lo que él necesita, y luego añades las tuyas
// (`this.raza`).
//
// ¿Hay que repetir todas las propiedades y funciones? NO. Heredas lo que no
// sobrescribes: si `Perro` no definiera `hablar()`, seguiría existiendo la
// versión de `Animal`. Solo defines de nuevo lo que quieres cambiar
// (sobrescritura) o lo nuevo (propiedades extra, métodos nuevos). Tampoco
// estás obligado a usar todos los métodos del padre; simplemente están
// disponibles hasta que los reemplaces.
//
// --- Ejemplo 2.1: qué pasa en este caso concreto -----------------------------
// - `Perro` hereda el contrato de tener `nombre` gracias a `super(nombre)`.
// - Hereda la idea de `hablar()` pero la SOBRESCRIBE: un perro ya no usa el
//   texto genérico de Animal, sino "ladra".
// - `raza` solo existe en Perro; Animal no la conoce.

class Animal {
  constructor(nombre, patas) {
    this.nombre = nombre; // propiedad del padre
    this.patas = patas;
  }

  hablar() { // método del padre
    return `${this.nombre} hace un sonido. ${this.patas} patas`;
  }
}

class Perro extends Animal {
  constructor(nombre, raza) { // método del hijo
    super(nombre);
    this.raza = raza;
    this.patas = 4;
  }
  // metodo obtener patas
  getPatas() {
    return this.patas;
  }
  // metodo setear patas
  setPatas(patas) {
    this.patas = patas;
  }
  hablar() { // método del hijo
    return `${this.nombre} ladra. (${this.raza}) ${this.getPatas()} patas`;
  }
}

const p = new Perro('Rocky', 'mestizo'); // objeto del hijo
p.setPatas(4);
console.log('2.1)', p.hablar(), p.getPatas()); // método del hijo

// --- Ejemplo 2.2: la hija hereda `url` y `getUrl()` sin volver a escribirlos ---
// Solo añade `listar()`, que reutiliza `getUrl()` del padre.

class ServicioBase {
  constructor(url) {
    this.url = url;
  }

  getUrl() {
    return this.url;
  }
}

class ServicioUsuarios extends ServicioBase {
  listar() {
    return `GET ${this.getUrl()}/usuarios`;
  }
}

const api = new ServicioUsuarios('https://api.ejemplo.com');
console.log('2.2)', api.listar());

// ═══════════════════════════════════════════════════════════════════════════
// 3) POLIMORFISMO — "muchas formas"
// ═══════════════════════════════════════════════════════════════════════════
//
// Es llamar al MISMO nombre de método o mensaje (`dibujar`, `enviar`) y que
// cada tipo responda a su manera. El código que usa el objeto no necesita preguntar 
// si es Circulo o Cuadrado por ejemplo:
// `if (esCirculo) ... else if (esCuadrado) ...` sino basta con confiar en que
// todos implementan el método esperado.
//
// Relación con la herencia (ejemplo 3.1): `Circulo` y `Cuadrado` HEREDAN de
// `Forma` la costumbre de tener un método `dibujar()`. La clase base ofrece
// una implementación por defecto ("forma genérica"); cada hija la REEMPLAZA
// por su lógica. Lo que "se hereda" aquí es la forma de interactuar (todos
// tienen `dibujar`), no el texto igual: eso es justamente el polimorfismo.
//
// Ejemplo 3.2: aquí no hay `extends`, pero sí polimorfismo "por forma" (duck
// typing): mientras exista `enviar(mensaje)`, el bucle funciona. En otros
// lenguajes a veces se fuerza una clase base común; en JS basta el mismo
// contrato de métodos.

// --- Ejemplo 3.1: misma señal `dibujar()`, distinta respuesta según la clase real

class Forma { // clase base (padre) lo mas generico posible
  dibujar() {
    return 'forma genérica';
  }
}

class Circulo extends Forma { // clase hija
  dibujar() {
    return 'dibujando círculo';
  }
}

class Cuadrado extends Forma { // clase hija
  dibujar() {
    return 'dibujando cuadrado';
  }
}

function renderizar(pepito) { // función que recibe un objeto de la clase Forma
  // No pregunta si es Circulo o Cuadrado: solo invoca el método polimórfico.
  console.log('3.1)', pepito.dibujar());
}

renderizar(new Circulo()); // objeto de la clase Circulo que implementa el método dibujar() nueva instancia de la clase
renderizar(new Cuadrado());

// --- Ejemplo 3.2: mismo contrato `enviar`, distintas implementaciones --------

class NotificacionEmail {
  enviar(mensaje) {
    return `[EMAIL] ${mensaje}`;
  }
}

class NotificacionSMS {
  enviar(mensaje) {
    return `[SMS] ${mensaje}`;
  }
}

const canales = [new NotificacionEmail(), new NotificacionSMS()]; // [0, 1]
canales.forEach((canal, i) => {
  console.log(`3.2) canal ${i + 1}:`, canal.enviar('Hola'));
});

// ═══════════════════════════════════════════════════════════════════════════
// 4) static — pertenecen a la clase, no a cada instancia. Se llaman con
//    NombreClase.metodo() y no tienen `this` de instancia (sí pueden usar
//    `this` como referencia a la propia clase en métodos estáticos).
// ═══════════════════════════════════════════════════════════════════════════

// --- Ejemplo 4.1: métodos estáticos (fábrica + cálculo entre dos puntos) ----
//
// `Punto.origen()` es estático: lo llamas en la clase. Por dentro devuelve
// `new Punto(0, 0)` — o sea, SÍ se crea una instancia; solo que el atajo
// es `Punto.origen()` en lugar de escribir tú el constructor con (0,0).
//
// `Punto.distancia(a, b)` también es estático: no es `o.distancia(q)`; recibe
// DOS instancias (`a` y `b`) y lee sus `.x` y `.y`. Por eso hace falta `o` y
// `q`: son esos dos puntos. Sí se usan — van como primer y segundo argumento.

class Punto {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  static origen() {
    return new Punto(0, 0);
  }

  static distancia(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
}

const o = Punto.origen(); // instancia en (0, 0) — el origen
const q = new Punto(3, 4); // otra instancia en (3, 4)
// o y q SÍ se usan aquí abajo: distancia necesita dos puntos para medir entre ellos
console.log('4.1) Distancia al origen:', Punto.distancia(o, q));

// --- Ejemplo 4.2: contador compartido por la clase ---------------------------

class Sesion {
  static contador = 0;

  constructor(usuario) {
    this.usuario = usuario;
    Sesion.contador += 1; // incrementa el contador estático de la clase
  }

  static totalSesiones() {
    return Sesion.contador; // devuelve el contador estático de la clase
  }
}

new Sesion('a'); // objeto de la clase Sesion que implementa el método constructor() nueva instancia de la clase
new Sesion('b'); // objeto de la clase Sesion que implementa el método constructor() nueva instancia de la clase
console.log('4.2) Sesiones creadas:', Sesion.totalSesiones());
 // método estático de la clase Sesion que devuelve el contador estático de la clase

// ═══════════════════════════════════════════════════════════════════════════
// EXTRA: temas relacionados que suelen ir con lo anterior
// ═══════════════════════════════════════════════════════════════════════════
// - `super`: en subclases, llama al constructor o métodos del padre.
// - Prototipo: cada objeto tiene una cadena de prototipos (__proto__ / Object.getPrototypeOf).
// - `instanceof` y comparación de prototipos para saber el "tipo".
// - Encapsulación: convención _propiedadPrivada; en estándares recientes,
//   campos privados con # (ES2022) — no forman parte de ES2016 estricto.
// - Composición vs herencia: a veces es mejor tener un objeto "servicio"
//   dentro de la clase que heredar de muchas capas.

console.log('\n--- Fin clases / POO ---');

/* super es una palabra reservada en javascript que se usa para llamar al constructor de la clase padre
para que sirve?
para reutilizar el constructor de la clase padre
para llamar al constructor de la clase padre
para llamar al método de la clase padre
para acceder a la propiedad de la clase padre

donde se usa?
en la clase hija
super() se usa para llamar al constructor de la clase padre
super.metodo() se usa para llamar al método de la clase padre
super.propiedad se usa para acceder a la propiedad de la clase padre
*/
//super() se usa para llamar al constructor de la clase padre


