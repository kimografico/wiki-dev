import BotonAprendida from "./BotonAprendida.astro";

export default {
  component: BotonAprendida,
};

export const SinMarcar = {
  args: { slug: "astro" },
};

export const ConEtiqueta = {
  args: { slug: "astro", etiqueta: true },
};
