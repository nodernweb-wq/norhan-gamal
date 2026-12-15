import Photo from "../Photo";
import SectionTitle from "../SectionTitle";

export default function MoodBoards({ data }) {
  return (
    <section id={data.id} aria-labelledby="mood-title" className="border-b-2 border-ink bg-sand">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <SectionTitle id="mood-title" box rotate={-1}>
            {data.title}
          </SectionTitle>
          <p className="font-hand text-lg font-bold lg:hidden">
            {data.hint.replace("->", "")}
            <span className="nudge" aria-hidden="true">→</span>
          </p>
        </div>

        <ul className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto px-1 pb-10 pt-2 [scrollbar-width:thin] lg:grid lg:grid-cols-5 lg:overflow-visible">
          {data.items.map((m) => (
            <li
              key={m.title}
              className="moodcard reveal w-[250px] shrink-0 snap-center border-2 border-ink bg-white p-5 shadow-[6px_6px_0_var(--color-ink)] transition-[rotate,translate] duration-300 hover:!rotate-0 hover:-translate-y-2 lg:w-auto"
              style={{ rotate: `${m.rotate}deg` }}
            >
              <h3 className="font-hand text-2xl font-bold leading-none">{m.title}</h3>
              <p className="mt-2 min-h-[5.6rem] text-sm leading-relaxed">{m.text}</p>
              <div className="mt-3 border border-ink/60">
                <Photo src={m.image} alt={m.alt} ratio="1 / 0.88" sizes="(min-width: 1024px) 20vw, 250px" />
              </div>
              <ul className="mt-4 flex gap-2" aria-label={`${m.title} palette`}>
                {m.colors.map((c, i) => (
                  <li
                    key={c + i}
                    className="swatch h-8 flex-1 border border-ink/70"
                    style={{ backgroundColor: c }}
                    title={c}
                  />
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
