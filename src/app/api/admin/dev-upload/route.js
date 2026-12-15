import fs from "node:fs";
import path from "node:path";
import { isDevBypass } from "@/lib/dev-mode";

export const dynamic = "force-dynamic";

// للتطوير المحلي فقط (ADMIN_DEV_BYPASS=1). على السيرفر الحقيقي بيرجّع 404.
export async function PUT(request) {
  if (!isDevBypass()) return new Response("Not found", { status: 404 });
  const key = new URL(request.url).searchParams.get("key") || "";
  if (!/^uploads\/[\w\-/.]+$/.test(key) || key.includes("..")) return new Response("Bad key", { status: 400 });
  const file = path.join(process.cwd(), "public", key);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, Buffer.from(await request.arrayBuffer()));
  return Response.json({ ok: true });
}
