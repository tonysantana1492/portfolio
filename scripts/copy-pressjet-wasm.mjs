// Copies the PressJet engine next to the static files, where the résumé worker fetches it.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = join(root, "node_modules/@pressjet/wasm/dist/pressjet.wasm");
const target = join(root, "public/pressjet/pressjet.wasm");

mkdirSync(dirname(target), { recursive: true });
copyFileSync(source, target);
