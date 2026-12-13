import { access, cp, mkdir, rm } from "node:fs/promises";
import { join } from "node:path";

const root = process.cwd();
const output = join(root, "www");

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of ["index.html", "style.css", "script.js"]) {
  await access(join(root, file));
  await cp(join(root, file), join(output, file));
}

try {
  await access(join(root, "assets"));
  await cp(join(root, "assets"), join(output, "assets"), {
    recursive: true,
    force: true
  });
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

console.log("Web app prepared successfully in ./www");
