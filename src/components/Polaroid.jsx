import Photo from "./Photo";

// إطار صورة "بولارويد" بشريط لاصق. children = الكابشن تحت الصورة
export default function Polaroid({
  src,
  alt,
  ratio,
  sizes,
  rotate = 0,
  offset,
  priority = false,
  reveal = true,
  className = "",
  badge,
  tab,
  hint,
  children,
}) {
  return (
    <figure
      className={`polaroid ${reveal ? "reveal" : ""} ${className}`}
      style={{ "--r": `${rotate}deg`, ...(offset ? { "--off": `${offset}px` } : {}) }}
    >
      {tab ? <span className="folder-tab">{tab}</span> : null}
      <div className="relative">
        <Photo src={src} alt={alt} ratio={ratio} sizes={sizes} priority={priority} />
        {hint ? <span className="folder-hint" aria-hidden="true">{hint}</span> : null}
        {badge ? (
          <span className="absolute left-3 top-3 z-10 border-2 border-ink bg-sky px-2.5 py-1 text-xs font-bold shadow-[3px_3px_0_var(--color-ink)]">
            {badge}
          </span>
        ) : null}
      </div>
      {children ? <figcaption className="pt-3">{children}</figcaption> : null}
    </figure>
  );
}
