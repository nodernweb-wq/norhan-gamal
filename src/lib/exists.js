import fs from "node:fs";
import path from "node:path";

// بيتأكد إن الملف موجود جوه public/ (وقت الرندر على السيرفر)
export const publicFileExists = (src) => {
  try {
    if (/^https?:\/\//i.test(src || "")) return true; // ملف على Cloudflare R2
    return Boolean(src) && fs.existsSync(path.join(process.cwd(), "public", src));
  } catch {
    return false;
  }
};
