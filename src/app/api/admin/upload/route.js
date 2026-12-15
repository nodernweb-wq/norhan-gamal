import { errorResponse, HttpError, requireAdmin } from "@/lib/admin-auth";
import { MAX_IMAGE_BYTES, MAX_VIDEO_BYTES, presignUpload, r2Configured } from "@/lib/r2";
import { isDevBypass } from "@/lib/dev-mode";

export const dynamic = "force-dynamic";

const IMAGE = ["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"];
const VIDEO = ["video/mp4", "video/webm", "video/quicktime"];
const EXT = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/gif": "gif", "video/mp4": "mp4", "video/webm": "webm", "video/quicktime": "mov" };

// body: { name, type, size } → { uploadUrl, publicUrl }
export async function POST(request) {
  try {
    await requireAdmin(request);
    const { name = "file", type, size } = await request.json();
    const isVideo = VIDEO.includes(type);
    if (!isVideo && !IMAGE.includes(type)) throw new HttpError(400, "نوع الملف غير مدعوم (صور: JPG/PNG/WebP/AVIF — فيديو: MP4/WebM)");
    if (!Number.isInteger(size) || size <= 0) throw new HttpError(400, "حجم الملف غير صحيح");
    if (isVideo && size > MAX_VIDEO_BYTES) throw new HttpError(413, "الفيديو أكبر من 100 ميجا");
    if (!isVideo && size > MAX_IMAGE_BYTES) throw new HttpError(413, "الصورة كبيرة جداً (الحد 30 ميجا)");

    const base = String(name).replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 40) || "file";
    const now = new Date();
    const key = `uploads/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${crypto.randomUUID().slice(0, 8)}-${base}.${EXT[type]}`;

    if (isDevBypass()) return Response.json({ uploadUrl: `/api/admin/dev-upload?key=${encodeURIComponent(key)}`, publicUrl: `/${key}` });
    if (!r2Configured()) throw new HttpError(500, "Cloudflare R2 غير مُعدّ (راجع متغيرات البيئة R2_*)");
    return Response.json(await presignUpload({ key, contentType: type, size }));
  } catch (e) {
    return errorResponse(e);
  }
}
