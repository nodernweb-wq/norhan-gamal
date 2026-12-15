"use client";

import { useRef, useState } from "react";

// كارت الـ Folder: لما تدوس عليه بيفتح dialog فيه الصور والفيديوهات.
// الشرائح والـ thumbnails بتتجهز على السيرفر وبتتحمل واحدة واحدة (الشريحة الحالية بس).
export default function FolderCard({ id, title, meta, slides, thumbs, captions, children }) {
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const total = slides.length;

  const open = () => {
    setI(0);
    ref.current?.showModal();
  };
  const close = () => ref.current?.close();
  const go = (d) => setI((v) => (v + d + total) % total);

  const onKeyDown = (e) => {
    if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <div className="folder-wrap relative">
      {children}
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        aria-label={`Open folder: ${title}`}
        className="absolute inset-0 z-20 cursor-pointer"
      />

      <dialog
        ref={ref}
        className="gallery"
        aria-labelledby={`g-title-${id}`}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === ref.current && close()}
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-ink bg-lime px-5 py-3">
          <div className="min-w-0">
            <h3 id={`g-title-${id}`} className="font-hand text-[1.4rem] font-bold leading-tight">
              {title}
            </h3>
            <p className="text-xs leading-snug sm:text-sm">{meta}</p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden text-sm font-bold sm:inline" aria-live="polite">
              {i + 1} / {total}
            </span>
            <button type="button" onClick={close} className="btn py-1.5! px-3! text-sm!" autoFocus>
              Close <span aria-hidden="true">✕</span>
            </button>
          </div>
        </div>

        <div className="relative h-[min(60svh,620px)] shrink-0 bg-sand">
          <div key={i} className="slide-in absolute inset-0">
            {slides[i]}
          </div>

          {total > 1 ? (
            <>
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous"
                className="btn absolute left-3 top-1/2 z-10 h-11 w-11 -translate-y-1/2 justify-center rounded-full! p-0! text-lg!"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next"
                className="btn absolute right-3 top-1/2 z-10 h-11 w-11 -translate-y-1/2 justify-center rounded-full! p-0! text-lg!"
              >
                →
              </button>
            </>
          ) : null}
        </div>

        <div className="flex items-center justify-between gap-4 border-t-2 border-ink bg-cream px-4 py-3">
          <ul className="flex min-w-0 gap-2 overflow-x-auto pb-1 [scrollbar-width:thin]" aria-label="Folder items">
            {thumbs.map((t, idx) => (
              <li key={idx} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setI(idx)}
                  aria-label={`Show item ${idx + 1}`}
                  aria-current={idx === i ? "true" : undefined}
                  className={`block h-14 w-[4.5rem] border-2 transition-[translate,border-color] hover:-translate-y-0.5 ${
                    idx === i ? "border-pink shadow-[3px_3px_0_var(--color-ink)]" : "border-ink"
                  }`}
                >
                  {t}
                </button>
              </li>
            ))}
          </ul>
          {captions[i] ? <p className="hidden max-w-[16rem] text-right text-sm leading-snug md:block">{captions[i]}</p> : null}
        </div>
      </dialog>
    </div>
  );
}
