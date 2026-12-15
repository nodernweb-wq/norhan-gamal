import Polaroid from "../Polaroid";
import SectionTitle from "../SectionTitle";

export default function AiExperiments({ data }) {
  return (
    <section id={data.id} aria-labelledby="ai-title" className="border-b-2 border-ink bg-sky">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10">
        <SectionTitle id="ai-title" box rotate={-0.6}>
          {data.title}
        </SectionTitle>

        <p className="reveal mt-7 max-w-[26rem] border-2 border-ink bg-cream p-4">{data.note}</p>

        <ul className="mt-12 grid grid-cols-1 items-start gap-10 sm:grid-cols-3">
          {data.items.map((it, i) => (
            <li key={it.image} className="sm:mt-[var(--off,0px)]" style={it.offset ? { "--off": `${it.offset}px` } : undefined}>
              <Polaroid
                src={it.image}
                alt={it.alt}
                ratio={it.ratio}
                rotate={it.rotate}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="shadow-[6px_6px_0_var(--color-ink)]!"
              >
                <span className="block border border-ink/60 bg-cream px-3 py-2 text-sm leading-snug">{it.caption}</span>
              </Polaroid>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
