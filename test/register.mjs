// Lets `node --test` import the TypeScript sources of this project directly, so the tests run the real
// functions (src/lib/compare.ts, src/lib/versus.ts, the sentence files) and not a copy of them.
//   node --import ./test/register.mjs --test test/compare.test.mjs test/cost.test.mjs test/region.test.mjs      (npm test)
// It transpiles each .ts/.tsx file with the TypeScript compiler that is already a dev dependency (no type
// check – that is `npm run typecheck`) and resolves the "@/…" alias to src/. Needs Node 22.15 or later.
import { registerHooks } from "node:module";
import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join, resolve as resolvePath } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import ts from "typescript";

const root = resolvePath(dirname(fileURLToPath(import.meta.url)), "..");
const isFile = (p) => existsSync(p) && statSync(p).isFile();
const probe = (base) => [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts"), join(base, "index.tsx")].find(isFile);

registerHooks({
  resolve(specifier, context, nextResolve) {
    const parent = context.parentURL?.startsWith("file:") ? fileURLToPath(context.parentURL) : null;
    const base = specifier.startsWith("@/")
      ? join(root, "src", specifier.slice(2))
      : specifier.startsWith(".") && parent && /\.tsx?$/.test(parent)
        ? resolvePath(dirname(parent), specifier)
        : null;
    const found = base && probe(base);
    if (found) return { url: pathToFileURL(found).href, shortCircuit: true };
    try {
      return nextResolve(specifier, context);
    } catch (error) {
      // Packages without an export map ("next/link") are imported without the extension, as the bundler allows.
      if (error?.code === "ERR_MODULE_NOT_FOUND" && /^[^./]/.test(specifier) && !/\.[cm]?js$/.test(specifier)) return nextResolve(`${specifier}.js`, context);
      throw error;
    }
  },
  load(url, context, nextLoad) {
    if (!/\.tsx?$/.test(url)) return nextLoad(url, context);
    const { outputText } = ts.transpileModule(readFileSync(fileURLToPath(url), "utf8"), {
      fileName: fileURLToPath(url),
      compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
    });
    return { format: "module", source: outputText, shortCircuit: true };
  },
});
