"use client";

import { useState } from "react";

// قائمة الموبايل (زرار Menu منقط). الـ JS هنا بس لفتح/قفل القائمة.
export default function MobileMenu({ links, cta }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="md:hidden" onKeyDown={(e) => e.key === "Escape" && close()}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-3 border-[3px] border-dashed border-ink bg-tape px-4 py-2 text-[1.05rem] font-bold leading-none"
      >
        Menu
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-ink" strokeWidth="3" strokeLinecap="round">
          {open ? <path d="M5 5 L19 19 M19 5 L5 19" /> : <path d="M3 6 H21 M3 12 H21 M3 18 H21" />}
        </svg>
      </button>

      {open ? (
        <nav
          id="mobile-nav"
          aria-label="Mobile"
          className="menu-in absolute inset-x-0 top-full border-b-2 border-ink bg-cream px-5 pb-6 pt-3 shadow-[0_8px_0_rgb(21_21_21/0.12)]"
        >
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b-2 border-dashed border-ink/30">
                <a href={l.href} onClick={close} className="block py-3 font-display text-3xl tracking-wide">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={cta.href} onClick={close} className="btn btn-dark mt-5 w-full justify-center">
            {cta.label}
          </a>
        </nav>
      ) : null}
    </div>
  );
}
