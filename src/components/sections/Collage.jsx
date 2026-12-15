import Polaroid from "../Polaroid";

export default function Collage({ data }) {
  return (
    <section id={data.id} aria-labelledby="collage-title" className="dotted border-b-2 border-ink">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10">
        <div className="reveal-stamp inline-block max-w-full -rotate-1">
          <div className="border-2 border-ink bg-cream px-6 py-5 shadow-[8px_8px_0_var(--color-ink)] sm:px-9">
            <h2 id="collage-title" className="title-chip text-[clamp(2.4rem,9vw,6.4rem)] leading-[0.9]">
              {data.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base">{data.subtitle}</p>
          </div>
        </div>

        <ul className="mt-16 grid grid-cols-1 items-start gap-10 sm:grid-cols-3">
          {data.items.map((it) => (
            <li key={it.image} className="sm:mt-[var(--off,0px)]" style={it.offset ? { "--off": `${it.offset}px` } : undefined}>
              <Polaroid
                src={it.image}
                alt={it.alt}
                ratio={it.ratio}
                rotate={it.rotate}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="p-3!"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
