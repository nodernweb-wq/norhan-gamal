// يفحص كل مسارات الصور المكتوبة في src/data ويقولك مين ناقص في public/
// الاستخدام: npm run images:check
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const dataDir = path.join(root, "src", "data");
const found = new Map();

const walk = (v, file) => {
  if (typeof v === "string" && (v.startsWith("/images/") || v.startsWith("/videos/"))) {
    if (!found.has(v)) found.set(v, new Set());
    found.get(v).add(file);
  } else if (Array.isArray(v)) v.forEach((x) => walk(x, file));
  else if (v && typeof v === "object") Object.values(v).forEach((x) => walk(x, file));
};

for (const f of fs.readdirSync(dataDir).filter((n) => n.endsWith(".js"))) {
  const mod = await import(pathToFileURL(path.join(dataDir, f)).href);
  walk(mod.default, f);
}

let missing = 0;
for (const [src, files] of [...found].sort()) {
  const ok = fs.existsSync(path.join(root, "public", src));
  if (!ok) missing++;
  console.log(`${ok ? "✔" : "✘ MISSING"}  public${src}   (${[...files].join(", ")})`);
}
console.log(`\n${found.size - missing}/${found.size} images found.`);
