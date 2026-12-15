import "server-only";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100MB للفيديو
export const MAX_IMAGE_BYTES = 30 * 1024 * 1024; // الصور براحته (حد أمان 30MB)

export const r2Configured = () =>
  Boolean(process.env.R2_ACCOUNT_ID && process.env.R2_ACCESS_KEY_ID && process.env.R2_SECRET_ACCESS_KEY && process.env.R2_BUCKET && process.env.R2_PUBLIC_URL);

let client;
const s3 = () =>
  (client ??= new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY },
  }));

// رابط رفع مؤقت (5 دقايق) — المتصفح بيرفع الملف مباشرة لـ R2 (مش بيعدي على السيرفر)
// الحجم متوقّع في الـ signature فلو حد حاول يرفع أكبر من اللي اتصرّح بيه R2 بيرفض.
export async function presignUpload({ key, contentType, size }) {
  const url = await getSignedUrl(
    s3(),
    new PutObjectCommand({ Bucket: process.env.R2_BUCKET, Key: key, ContentType: contentType, ContentLength: size }),
    { expiresIn: 300 },
  );
  return { uploadUrl: url, publicUrl: `${process.env.R2_PUBLIC_URL.replace(/\/$/, "")}/${key}` };
}
