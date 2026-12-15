import Image from "next/image";
import { publicFileExists } from "@/lib/exists";

// ─── عناصر المودل (سيرفر): بتتأكد إن الملف موجود وإلا بترسم placeholder ───

const Placeholder = ({ label, alt }) => (
  <div role="img" aria-label={alt} className="photo-ph">
    {process.env.NODE_ENV !== "production" ? <span>{label}</span> : null}
  </div>
);

// الشريحة الكبيرة في المودل
export function Slide({ m }) {
  if (m.type === "video") {
    if (!publicFileExists(m.src)) return <Placeholder label={m.src} alt={m.alt || "Video"} />;
    return (
      <video
        key={m.src}
        className="h-full w-full bg-ink object-contain"
        controls
        playsInline
        preload="metadata"
        poster={publicFileExists(m.poster) ? m.poster : undefined}
        aria-label={m.alt}
      >
        <source src={m.src} type={m.mime || "video/mp4"} />
      </video>
    );
  }

  if (m.type === "embed") {
    return (
      <iframe
        src={m.url}
        title={m.alt || "Embedded video"}
        loading="lazy"
        allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
        allowFullScreen
        referrerPolicy="strict-origin-when-cross-origin"
        className="h-full w-full border-0 bg-ink"
      />
    );
  }

  if (!publicFileExists(m.src)) return <Placeholder label={m.src} alt={m.alt} />;
  return (
    <Image
      src={m.src}
      alt={m.alt}
      fill
      sizes="(min-width: 1100px) 1050px, 96vw"
      className="object-contain"
    />
  );
}

// الصورة الصغيرة في شريط الـ thumbnails
export function Thumb({ m }) {
  const isVideo = m.type === "video" || m.type === "embed";
  const src = isVideo ? m.poster : m.src;
  const ok = publicFileExists(src);
  return (
    <span className="relative block h-full w-full overflow-hidden bg-sand">
      {ok ? (
        <Image src={src} alt="" fill sizes="88px" className="object-cover" />
      ) : (
        <span className="photo-ph" aria-hidden="true" />
      )}
      {isVideo ? (
        <span aria-hidden="true" className="absolute inset-0 grid place-items-center bg-ink/35">
          <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white stroke-ink" strokeWidth="1.5">
            <path d="M8 5 L19 12 L8 19 Z" />
          </svg>
        </span>
      ) : null}
    </span>
  );
}
