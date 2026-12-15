import Image from "next/image";
import { publicFileExists as exists } from "@/lib/exists";

export default function Photo({
  src,
  alt,
  ratio = "4 / 3",
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  priority = false,
  className = "",
}) {
  const ok = exists(src);
  return (
    <div className={`photo ${className}`} style={{ aspectRatio: ratio }}>
      {ok ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <span className="photo-ph" role="img" aria-label={alt}>
          {process.env.NODE_ENV !== "production" ? <span>{src}</span> : null}
        </span>
      )}
    </div>
  );
}
