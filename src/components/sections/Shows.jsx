import SectionTitle from "../SectionTitle";

export default function Shows({ data }) {
  const g = data.group;
  const tilts = [-1, 0.8, -0.6, 1, -0.9];
  return (
    <section id={data.id} aria-labelledby="shows-title" className="border-b-2 border-ink">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center gap-6">
          <SectionTitle id="shows-title" color="sky" rotate={-1.5}>
            {data.title}
          </SectionTitle>
          <p className="reveal-left font-hand text-2xl font-bold">{data.subtitle}</p>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
          {data.tickets.map((t, i) => (
            <li
              key={t.year + t.title}
              className="polaroid reveal px-5! py-5!"
              style={{ "--r": `${tilts[i % tilts.length]}deg` }}
            >
              <div className="flex items-baseline justify-between gap-2 font-bold">
                <span className="text-red">{t.year}</span>
                <span className="text-sm tracking-wide text-ink/80">ADMIT ONE</span>
              </div>
              <hr className="my-3 border-0 border-t-2 border-dashed border-ink" />
              <h3
                className="font-hand text-lg font-bold leading-tight"
                {...(t.rtl ? { lang: "ar", dir: "rtl" } : {})}
              >
                {t.title}
              </h3>
              <p className="mt-2 text-sm leading-snug text-ink/75">{t.place}</p>
            </li>
          ))}
        </ul>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.45fr_1fr]">
          <p className="reveal-left border-2 border-ink bg-white p-6 font-hand text-[clamp(1.2rem,2.6vw,1.6rem)] font-bold leading-[1.7] shadow-[7px_7px_0_var(--color-ink)]">
            {g.before}{" "}
            <span lang="ar" dir="rtl" className="normal-case">
              {g.arabic}
            </span>{" "}
            {g.after}
          </p>

          <div className="polaroid reveal-right border-2! bg-lime! p-6!" style={{ "--r": "1deg" }}>
            <h3 className="font-hand text-lg font-bold">{data.competitions.title}</h3>
            <ul className="mt-3 space-y-3 text-[0.95rem] leading-relaxed">
              {data.competitions.items.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="reveal mx-auto mt-12 -rotate-[0.4deg] border-2 border-dashed border-ink bg-tape/80 px-5 py-7 text-center font-hand text-[clamp(1.05rem,2.3vw,1.4rem)] font-bold leading-[1.8]">
          {data.clients.label} {data.clients.items.join(" · ")}
        </p>
      </div>
    </section>
  );
}
