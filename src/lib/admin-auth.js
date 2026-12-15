import "server-only";
import { adminAuth } from "@/lib/firebase-admin";
import { isDevBypass } from "@/lib/dev-mode";

// بيتأكد إن الطلب جاي من أدمن مسجّل دخول (Firebase ID token في header Authorization)
// ADMIN_EMAILS (إجباري): قائمة إيميلات مسموحة مفصولة بفاصلة. أي حساب تاني (حتى لو اتسجل في Firebase) مرفوض.
export async function requireAdmin(request) {
  if (isDevBypass()) return { email: "dev@local" };
  const h = request.headers.get("authorization") || "";
  const token = h.startsWith("Bearer ") ? h.slice(7) : "";
  if (!token) throw new HttpError(401, "Unauthorized");
  let decoded;
  try {
    decoded = await adminAuth().verifyIdToken(token);
  } catch {
    throw new HttpError(401, "Invalid token");
  }
  const allow = (process.env.ADMIN_EMAILS || "").split(",").map((s) => s.trim().toLowerCase()).filter(Boolean);
  if (!allow.length) throw new HttpError(500, "ADMIN_EMAILS is not set");
  if (!allow.includes((decoded.email || "").toLowerCase())) throw new HttpError(403, "هذا الحساب غير مصرّح له بدخول لوحة التحكم");
  return decoded;
}

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}
export const errorResponse = (e) =>
  Response.json({ error: e?.message || "Error" }, { status: e instanceof HttpError ? e.status : 500 });
