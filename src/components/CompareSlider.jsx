"use client";

import { useRef } from "react";

// الـ JS الوحيد في الصفحة تقريبًا: بيحدّث متغير CSS (--pos) بدون re-render
export default function CompareSlider({ before, after, beforeLabel, afterLabel }) {
  const ref = useRef(null);
  const onInput = (e) => {
    ref.current?.style.setProperty("--pos", `${e.target.value}%`);
  };

  return (
    <div
      ref={ref}
      className="compare relative aspect-[16/9] w-full overflow-hidden border-2 border-ink bg-sand sm:aspect-[16/8.2]"
    >
      <div className="absolute inset-0">{before}</div>
      <div className="compare-after absolute inset-0">{after}</div>

      <span className="absolute left-3 top-3 z-10 border-2 border-ink bg-white px-3 py-1 text-xs font-bold sm:left-5 sm:top-5 sm:text-sm">
        {beforeLabel}
      </span>
      <span className="absolute right-3 top-3 z-10 border-2 border-ink bg-lime px-3 py-1 text-xs font-bold sm:right-5 sm:top-5 sm:text-sm">
        {afterLabel}
      </span>

      <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[var(--pos)] z-10 w-[3px] -translate-x-1/2 bg-ink" />
      <span
        aria-hidden="true"
        className="compare-handle pointer-events-none absolute left-[var(--pos)] top-1/2 z-20 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink bg-lime text-xs font-bold shadow-[3px_3px_0_var(--color-ink)]"
      >
        &lt;&gt;
      </span>

      <input
        type="range"
        min="0"
        max="100"
        step="0.5"
        defaultValue="50"
        onInput={onInput}
        aria-label={`${beforeLabel} / ${afterLabel}`}
        className="absolute inset-0 z-30 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
