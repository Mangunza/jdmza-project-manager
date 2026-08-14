import { cp, mkdir } from "node:fs/promises";
import { dirname } from "node:path";

/**
 * ============================================================
 * COPY UI STYLES
 * ============================================================
 *
 * O TypeScript compila os componentes React para:
 *
 *   packages/ui/dist
 *
 * Porém, os ficheiros CSS Modules não são gerados pelo
 * TypeScript.
 *
 * Este script copia manualmente os CSS necessários de src
 * para dist, mantendo a mesma estrutura de diretórios.
 */

const files = [
  {
    source: "src/components/Button/styles/button.module.css",
    destination: "dist/components/Button/styles/button.module.css",
  },
  {
    source: "src/components/ProfileName/ProfileName.module.css",
    destination: "dist/components/ProfileName/ProfileName.module.css",
  },
  {
    source: "src/components/UserProfile/UserProfile.module.css",
    destination: "dist/components/UserProfile/UserProfile.module.css",
  },
];

/**
 * Copia cada ficheiro CSS.
 */
for (const file of files) {
  await mkdir(dirname(file.destination), {
    recursive: true,
  });

  await cp(file.source, file.destination);

  console.log(
    `Copied: ${file.source} -> ${file.destination}`
  );
}

console.log("UI styles copied successfully.");