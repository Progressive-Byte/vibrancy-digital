/**
 * npm run generate — run after changing fields or dashboard components.
 * Rewrites src/payload-types.ts and the dashboard's importMap.js.
 *
 * Payload's own command fails on Node 24 (a bug in the tsx version it uses),
 * so the config is bundled with esbuild here and passed to the same functions.
 */
import { rm } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import { generateImportMap } from "payload";
import { generateTypes } from "payload/node";

// Neither step connects to the database; the config only needs some value.
process.env.PAYLOAD_SECRET ||= "generate";
process.env.MONGODB_URI ||= "mongodb://127.0.0.1/unused";

const root = process.cwd();
// Inside src, because the config works out its paths from its own location.
const bundle = path.join(root, "src/.payload-config.mjs");
try {
  await build({
    entryPoints: [path.join(root, "src/payload.config.ts")],
    outfile: bundle,
    bundle: true,
    platform: "node",
    format: "esm",
    jsx: "automatic",
    external: ["payload", "@payloadcms/*", "sharp", "next", "next/*", "react", "react/*"],
    // Plain Node needs the file name that Next resolves by itself.
    alias: { "next/cache": "next/cache.js" },
    logLevel: "error",
  });
  const config = await (await import(pathToFileURL(bundle).href)).default;
  await generateTypes(config);
  await generateImportMap(config, { force: true, log: true });
} finally {
  await rm(bundle, { force: true });
}
process.exit(0);
