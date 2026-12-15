import Image from "next/image";
import Polaroid from "../Polaroid";
import SectionTitle from "../SectionTitle";

const skillColors = {
  lime: "bg-lime",
  white: "bg-white",
  sky: "bg-sky",
  mint: "bg-mint",
  pink: "bg-pink",
};
const tilts = ["-0.9deg", "0.7deg", "-0.5deg", "0.8deg", "-0.6deg", "0.4deg"];

export default function About({ data }) {
  const t = data.timeline;
  return (
    <section id={data.id} aria-labelledby="about-title" className="border-b-2 border-ink">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10">
        <SectionTitle id="about-title" color="lime" arrow>
          {data.title}
        </SectionTitle>

        <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* ───── Left: studio + portrait ───── */}
          <div className="relative">
            <Polaroid
              src={data.studio.image}
              alt={data.studio.alt}
              ratio="1 / 0.92"
              rotate={-1.5}
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="max-w-[460px]"
            >
              <span className="text-[0.95rem]">{data.studio.caption}</span>
            </Polaroid>

            <div className="reveal-left relative -mt-8 ml-[16%] w-[52%] max-w-[260px]">
              <Image
                src={data.portrait.src}
                alt={data.portrait.alt}
                width={1208}
                height={1302}
                sizes="(min-width: 1024px) 20vw, 45vw"
                className="coral h-auto w-full"
              />
            </div>
          </div>

          {/* ───── Right ───── */}
          <div className="min-w-0">
            <blockquote className="reveal-right border-2 border-ink bg-white p-6 shadow-[8px_8px_0_var(--color-ink)] sm:p-8">
              <p className="text-[1.02rem] leading-[1.85]">{data.quote}</p>
            </blockquote>

            <div className="lined relative mt-10 border-2 border-ink px-5 pb-8 pt-12 sm:px-7">
              <h3 className="absolute left-5 top-4 border border-ink bg-white px-3 py-1 font-hand text-xl font-bold text-red">
                {t.label}
              </h3>
              <ul className="space-y-2.5 text-[0.95rem] leading-[1.75]">
                {t.items.map((it) => (
                  <li key={it.date + it.text} className="tl-item">
                    <b>{it.date}:</b> {it.text}
                  </li>
                ))}
              </ul>

              {t.more?.length ? (
                <details className="group mt-5">
                  <summary className="btn inline-flex cursor-pointer list-none bg-tape! font-hand text-base! [&::-webkit-details-marker]:hidden">
                    <span className="group-open:hidden">{t.moreLabel}</span>
                    <span className="hidden group-open:inline">Show less</span>
                  </summary>
                  <ul className="mt-4 space-y-2.5 text-[0.95rem] leading-[1.75]">
                    {t.more.map((it) => (
                      <li key={it.date + it.text}>
                        <b>{it.date}:</b> {it.text}
                      </li>
                    ))}
                  </ul>
                </details>
              ) : null}
            </div>

            <h3 className="mt-12 font-hand text-xl font-bold">{data.courses.title}</h3>
            <ul className="mt-4 flex flex-col items-start gap-2.5">
              {data.courses.items.map((c, i) => (
                <li
                  key={c}
                  className="reveal border border-ink/60 bg-sand px-4 py-2 text-[0.9rem] transition-transform duration-300 hover:-translate-y-1 hover:!rotate-0"
                  style={{ rotate: tilts[i % tilts.length] }}
                >
                  {c}
                </li>
              ))}
            </ul>

            <h3 className="mt-12 font-hand text-xl font-bold">{data.skills.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-3.5">
              {data.skills.items.map((s, i) => (
                <li
                  key={s.label}
                  className={`border-2 border-ink px-3.5 py-1.5 text-sm font-bold transition-transform duration-200 hover:-translate-y-1 hover:rotate-2 ${skillColors[s.color] ?? "bg-white"}`}
                  style={{ rotate: i % 3 === 0 ? "-0.6deg" : i % 3 === 1 ? "0.5deg" : "0deg" }}
                >
                  {s.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
