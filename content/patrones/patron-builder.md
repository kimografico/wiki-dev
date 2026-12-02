---
fecha: 2026-12-02
titulo: "Patrón builder"
resumen: "Patrón creacional que construye objetos complejos paso a paso con una API fluida y valida el resultado final."
categoria: concepto
tags: []
alias: ["patrón de construcción"]
relacionados: [builder, factory-method, abstract-factory, interfaz]
fuentes: ["https://refactoring.guru/design-patterns/builder"]
autoenlace: true
familia: creacional
---

## Problema

Un objeto necesita muchos campos, la mayoría opcionales. Un constructor con diez parámetros es difícil de leer y permite combinaciones inválidas; crear una subclase para cada configuración acaba siendo peor. El código que construye el objeto queda disperso entre llamadas y condiciones.

## Solución

Builder separa la construcción del objeto de su representación final. Un objeto constructor ofrece métodos encadenables para fijar cada parte y un método `construir()` que devuelve el producto terminado. La configuración se lee en orden, se puede validar en un solo lugar y el producto queda listo para usarse.

## Estructura

```ts
class Peticion {
  constructor(
    readonly url: string,
    readonly metodo: string,
    readonly cabeceras: Readonly<Record<string, string>>,
  ) {}
}

class PeticionBuilder {
  private url = "";
  private metodo = "GET";
  private cabeceras: Record<string, string> = {};

  conUrl(url: string): this {
    this.url = url;
    return this;
  }

  conMetodo(metodo: string): this {
    this.metodo = metodo;
    return this;
  }

  conCabecera(clave: string, valor: string): this {
    this.cabeceras[clave] = valor;
    return this;
  }

  construir(): Peticion {
    if (!this.url) throw new Error("La URL es obligatoria");
    return new Peticion(this.url, this.metodo, { ...this.cabeceras });
  }
}
```

## Ejemplo

```ts
const peticion = new PeticionBuilder()
  .conUrl("/api/entradas")
  .conMetodo("POST")
  .conCabecera("Content-Type", "application/json")
  .construir();

console.log(peticion.metodo); // POST
```

La llamada final valida que la URL exista antes de devolver el objeto.

## Cuándo usarlo

Cuando el objeto final tiene muchas opciones, se construye en varias fases o necesita representaciones distintas con el mismo procedimiento. Encaja bien en peticiones HTTP, consultas y configuraciones. No se justifica para objetos con dos o tres campos obligatorios: un constructor claro es más corto.

## Se confunde con

- **Builder** (el de la herramienta de build): aquel ejecuta una compilación y decide qué entra en el resultado; este patrón construye objetos en memoria.
- **Factory Method**: devuelve un objeto en una llamada y delega qué tipo concreto se crea. Builder controla cómo se arma un objeto complejo.
- **Abstract Factory**: produce una familia de objetos que deben ser compatibles entre sí, no un único objeto configurado paso a paso.
