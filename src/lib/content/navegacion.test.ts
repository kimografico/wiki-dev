import { describe, expect, it } from "vitest";
import {
  direccionSwipe,
  esSwipeValido,
  vecinas,
  type FichaNav,
} from "./navegacion.ts";

function ficha(slug: string): FichaNav {
  return { slug, titulo: slug, url: `/glosario/${slug}/` };
}

const secuencia = ["a", "b", "c", "d"].map(ficha);

describe("vecinas", () => {
  it("devuelve la vecina inmediata a cada lado", () => {
    expect(vecinas(secuencia, "b")).toEqual({
      anterior: ficha("a"),
      siguiente: ficha("c"),
    });
  });

  it("no rodea al llegar al principio o al final", () => {
    expect(vecinas(secuencia, "a")).toEqual({ siguiente: ficha("b") });
    expect(vecinas(secuencia, "d")).toEqual({ anterior: ficha("c") });
  });

  it("devuelve nada si la ficha actual no está en la secuencia o está vacía", () => {
    expect(vecinas(secuencia, "desconocida")).toEqual({});
    expect(vecinas([], "a")).toEqual({});
  });

  it("con el filtro en todo muestra las aprendidas igual", () => {
    expect(vecinas(secuencia, "c", ["b", "d"], false)).toEqual({
      anterior: ficha("b"),
      siguiente: ficha("d"),
    });
  });

  it("con solo pendientes salta las aprendidas hacia ambos lados", () => {
    expect(vecinas(secuencia, "c", ["a", "b"], true)).toEqual({
      siguiente: ficha("d"),
    });
    expect(vecinas(secuencia, "d", ["b", "c"], true)).toEqual({
      anterior: ficha("a"),
    });
  });

  it("funciona aunque la ficha actual esté aprendida", () => {
    expect(vecinas(secuencia, "c", ["b", "c"], true)).toEqual({
      anterior: ficha("a"),
      siguiente: ficha("d"),
    });
  });

  it("no devuelve enlaces si no queda ninguna pendiente", () => {
    expect(vecinas(secuencia, "c", ["a", "b", "d"], true)).toEqual({});
  });
});

describe("direccionSwipe", () => {
  it("deslizar a la izquierda avanza a la siguiente", () => {
    expect(direccionSwipe(-80, 0)).toBe("siguiente");
  });

  it("deslizar a la derecha vuelve a la anterior", () => {
    expect(direccionSwipe(80, 0)).toBe("anterior");
  });

  it("respeta el umbral mínimo", () => {
    expect(direccionSwipe(-64, 0)).toBe("siguiente");
    expect(direccionSwipe(-63, 0)).toBeUndefined();
  });

  it("ignora el scroll vertical", () => {
    expect(direccionSwipe(10, 120)).toBeUndefined();
    expect(direccionSwipe(-10, -120)).toBeUndefined();
  });

  it("ignora gestos diagonales", () => {
    expect(direccionSwipe(-80, 70)).toBeUndefined();
    expect(direccionSwipe(80, -70)).toBeUndefined();
  });

  it("acepta diagonales suaves siempre que domine lo horizontal", () => {
    expect(direccionSwipe(-80, 30)).toBe("siguiente");
  });

});

describe("esSwipeValido", () => {
  it("acepta un gesto rápido y horizontal", () => {
    expect(esSwipeValido(-90, 5, 300)).toBe("siguiente");
    expect(esSwipeValido(90, -5, 300)).toBe("anterior");
  });

  it("rechaza un gesto demasiado lento", () => {
    expect(esSwipeValido(-90, 0, 900)).toBeUndefined();
  });

  it("rechaza un gesto demasiado largo en el tiempo", () => {
    expect(esSwipeValido(-200, 0, 1000)).toBeUndefined();
  });

  it("rechaza duraciones imposibles", () => {
    expect(esSwipeValido(-90, 0, 0)).toBeUndefined();
    expect(esSwipeValido(90, 0, -10)).toBeUndefined();
  });

  it("rechaza movimientos verticales aunque sean rápidos", () => {
    expect(esSwipeValido(-20, 120, 100)).toBeUndefined();
  });
});
