import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "astro:transitions/client": fileURLToPath(
        new URL(
          "./src/scripts/__mocks__/astro-transitions-client.ts",
          import.meta.url,
        ),
      ),
    },
  },
  test: {
    passWithNoTests: true,
    include: ["src/**/*.test.ts", "scripts/**/*.test.ts"],
    coverage: {
      provider: "v8",
      // RNF-10: cobertura >= 90% obligatoria (objetivo de calidad 95%) sobre
      // la lógica TypeScript (lib/ y scripts/); se excluyen .astro, páginas,
      // stories y configuración.
      include: ["src/lib/**", "scripts/**"],
      exclude: ["**/*.test.ts", "**/*.stories.*"],
      reporter: ["text", "html"],
      thresholds: {
        lines: 90,
        functions: 90,
        branches: 90,
        statements: 90,
      },
    },
  },
});
