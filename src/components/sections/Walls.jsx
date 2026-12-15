import Polaroid from "../Polaroid";

export default function Walls({ data }) {
  return (
    <section id={data.id} aria-labelledby="walls-title" className="border-b-2 border-ink">
      <div className="mx-auto max-w-[1280px] px-5 pb-20 pt-4 sm:px-8 lg:px-10">
        <h2 id="walls-title" className="reveal-left font-hand text-[clamp(1.9rem,4.5vw,2.8rem)] font-bold leading-none text-red">
          {data.title}
        </h2>
        <p className="reveal mt-4 max-w-[46rem] border border-ink bg-paper p-4 leading-relaxed">{data.text}</p>

        <ul className="mt-12 grid grid-cols-1 items-start gap-10 sm:grid-cols-3">
          {data.items.map((it) => (
            <li key={it.image} className="sm:mt-[var(--off,0px)]" style={it.offset ? { "--off": `${it.offset}px` } : undefined}>
              <Polaroid
                src={it.image}
                alt={it.alt}
                ratio={it.ratio}
                rotate={it.rotate}
                sizes="(min-width: 640px) 33vw, 100vw"
              >
                <span className="text-[0.9rem]">{it.caption}</span>
              </Polaroid>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
