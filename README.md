# Curso de JavaScript (notas y ejercicios)

Material de práctica en archivos `.js` numerados en el **orden habitual de un curso** (de lo más básico a objetos y clases). Ejecuta cualquier archivo con **Node.js**:

```bash
node 01-fundamentos.js
```

Cambia el nombre según el tema que quieras repasar.

---

## Índice de archivos (orden del curso)

| # | Archivo | Tema |
|---|---------|------|
| 1 | `01-fundamentos.js` | Variables: `let`, `const`, `console.table` |
| 2 | `02-tipos.js` | Tipos primitivos, `null`/`undefined`, objetos y arrays intro |
| 3 | `03-hoisting.js` | Elevación de declaraciones; `function` vs `var` vs `let` |
| 4 | `04-condicionales.js` | `if` / `else`, truthy/falsy, ternario |
| 5 | `05-cilos.js` | `for`, `for...of`, `while` |
| 6 | `06-objetos.js` | Literales, métodos, desestructuración, `spread`, `Object.keys` |
| 7 | `07-clases-poo.js` | `class`, herencia, polimorfismo, `static`, getters |

---

## Panorama del curso (qué va antes y qué después)

1. **Fundamentos** — declarar nombres y reasignar con seguridad (`const` por defecto).
2. **Tipos** — qué puede guardar una variable (primitivos vs referencias).
3. **Hoisting** — cómo el motor lee el archivo antes de ejecutar línea a línea.
4. **Condicionales** — ramificar la lógica según datos.
5. **Ciclos** — repetir y recorrer colecciones.
6. **Objetos** — agrupar datos y funciones en un solo valor.
7. **Clases** — plantillas reutilizables y POO sobre prototipos.

---

## Clases básicas en JavaScript

La palabra `class` define una **plantilla** para crear objetos. Por debajo sigue el modelo de **prototipos** del lenguaje.

### Estructura mínima

```javascript
class Nombre {
  constructor(param1) {
    this.propiedad = param1;
  }

  metodo() {
    return this.propiedad;
  }
}

const instancia = new Nombre('valor');
```

- **`constructor`** — se ejecuta al hacer `new Nombre(...)`.
- **`this`** — la instancia actual en métodos de instancia.
- **`new`** — crea el objeto y enlaza el prototipo de la clase.

### Getter

```javascript
get fahrenheit() {
  return this.celsius * (9 / 5) + 32;
}
```

Uso: `instancia.fahrenheit` (sin paréntesis). Sintaxis `get nombre() { }`, no `=>`.

### Herencia

`extends` + `super(...)` en el constructor del hijo.

### `static`

Métodos de la clase: `NombreClase.metodo()`, no de cada instancia.

Detalle y ejemplos comentados: **`07-clases-poo.js`**.

---

## Entorno

- **ECMAScript moderno** (clases desde ES2015). Node.js 14+ o navegadores recientes ejecutan estos ejemplos sin transpilar.
