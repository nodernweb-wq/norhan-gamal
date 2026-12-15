import ContactForm from "../ContactForm";

export default function Contact({ data }) {
  const f = data.form;
  const wa = data.links.find((l) => l.kind === "whatsapp");
  const waHref = wa && /^\d{8,15}$/.test(wa.number || "") ? `https://wa.me/${wa.number}` : null;

  const links = data.links
    .map((l) => (l.kind === "whatsapp" ? (waHref ? { ...l, href: waHref } : null) : l))
    .filter(Boolean);

  return (
    <section id={data.id} aria-labelledby="contact-title" className="bg-lime">
      <div className="mx-auto grid max-w-[1280px] items-start gap-12 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-14 lg:px-10">
        {/* ───── Left ───── */}
        <div>
          <div className="reveal-left blob bg-pink px-8 pb-9 pt-10 sm:px-12">
            <h2 id="contact-title" className="font-display text-[clamp(2.5rem,7vw,4.1rem)] leading-[0.95]">
              {data.title}
            </h2>
            <p className="mt-4 font-hand text-3xl font-bold">{data.subtitle}</p>
          </div>

          <div className="reveal mt-9 border-2 border-ink bg-cream p-6 shadow-[7px_7px_0_var(--color-ink)]">
            <a href={`mailto:${data.email}`} className="relative inline-block break-all px-1 py-2 font-bold">
              {data.email}
              <svg aria-hidden="true" viewBox="0 0 300 50" preserveAspectRatio="none" className="pointer-events-none absolute -inset-x-2 -inset-y-1 h-[calc(100%+0.5rem)] w-[calc(100%+1rem)] fill-none stroke-red" strokeWidth="2" strokeLinecap="round">
                <path pathLength="1" className="draw-view" d="M150 4 C60 2 6 14 8 27 C10 40 80 48 160 46 C240 44 296 36 292 22 C288 8 220 3 140 5" />
              </svg>
            </a>
            <ul className="mt-5 flex flex-wrap gap-3">
              {links.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className={`btn shadow-[3px_3px_0_var(--color-ink)]! py-2! text-sm! ${l.variant === "dark" ? "bg-ink! text-cream!" : ""}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ───── Form ───── */}
        <ContactForm f={f} waNumber={waHref ? wa.number : ""} />
      </div>
    </section>
  );
}
