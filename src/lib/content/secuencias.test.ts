import { describe, expect, it } from "vitest";
import { SECUENCIAS, validarSecuencias } from "./secuencias.ts";

describe("validarSecuencias", () => {
  it("acepta un orden declarado que coincide con el contenido", () => {
    expect(
      validarSecuencias(
        { patrones: ["adapter", "observer", "repository"] },
        { patrones: ["adapter", "observer", "repository"] },
      ),
    ).toEqual([]);
  });

  it("avisa de slugs ausentes, inventados y repetidos", () => {
    const errores = validarSecuencias(
      { patrones: ["adapter", "repository", "inexistente", "adapter"] },
      { patrones: ["adapter", "observer", "repository", "adapter"] },
    );
    expect(errores).toContain(
      'patrones: el slug "adapter" está repetido en SECUENCIAS',
    );
    expect(errores).toContain(
      'patrones: SECUENCIAS declara "observer", que no existe en el contenido',
    );
    expect(errores).toContain('patrones: falta "inexistente" en SECUENCIAS');
  });

  it("no exige nada de colecciones sin entradas declaradas", () => {
    expect(validarSecuencias({})).toEqual([]);
  });

  it("cubre todas las colecciones del catálogo", () => {
    expect(Object.keys(SECUENCIAS)).toHaveLength(7);
    for (const slugs of Object.values(SECUENCIAS)) {
      expect(slugs.length).toBeGreaterThan(0);
    }
  });
});
