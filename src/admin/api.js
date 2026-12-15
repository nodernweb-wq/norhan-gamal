"use client";
// طبقة الاتصال بالـ API + الرفع على Cloudflare R2

let tokenGetter = async () => null;
export const setTokenGetter = (fn) => (tokenGetter = fn);

export async function api(path, { method = "GET", body } = {}) {
  const token = await tokenGetter();
  const res = await fetch(path, {
    method,
    headers: { ...(body ? { "Content-Type": "application/json" } : {}), ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
    cache: "no-store",
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `خطأ (${res.status})`);
  return data;
}

export const MAX_VIDEO = 100 * 1024 * 1024;
const fmt = (b) => (b / 1048576).toFixed(1) + " ميجا";

function imageSize(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => { resolve({ width: img.naturalWidth, height: img.naturalHeight }); URL.revokeObjectURL(url); };
    img.onerror = () => { resolve({ width: 0, height: 0 }); URL.revokeObjectURL(url); };
    img.src = url;
  });
}

// kind: "image" | "video". بيرجّع { url, width, height }
export async function uploadFile(file, kind, onProgress) {
  const isVideo = file.type.startsWith("video/");
  if (kind === "video" && !isVideo) throw new Error("اختر ملف فيديو (MP4 أو WebM)");
  if (kind === "image" && !file.type.startsWith("image/")) throw new Error("اختر ملف صورة (JPG / PNG / WebP)");
  if (isVideo && file.size > MAX_VIDEO) throw new Error(`حجم الفيديو ${fmt(file.size)} — الحد الأقصى 100 ميجا. قلّل جودة الفيديو أو اقصّه ثم ارفعه.`);

  const dims = kind === "image" ? await imageSize(file) : { width: 0, height: 0 };
  const { uploadUrl, publicUrl } = await api("/api/admin/upload", { method: "POST", body: { name: file.name, type: file.type, size: file.size } });

  await new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", uploadUrl);
    xhr.setRequestHeader("Content-Type", file.type);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress?.(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error(`فشل الرفع (${xhr.status}). تأكد من إعدادات CORS في Cloudflare R2.`)));
    xhr.onerror = () => reject(new Error("فشل الرفع. تأكد من الاتصال وإعدادات CORS في Cloudflare R2."));
    xhr.send(file);
  });
  return { url: publicUrl, ...dims };
}

export function youtubeToEmbed(input) {
  const s = String(input || "").trim();
  if (!s) return "";
  const m = s.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : s;
}
