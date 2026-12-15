import Polaroid from "../Polaroid";
import Photo from "../Photo";
import CompareSlider from "../CompareSlider";

export default function Process({ data }) {
  const c = data.compare;
  return (
    <section id={data.id} aria-labelledby="process-title" className="border-b-2 border-ink bg-lime">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10">
        <div className="reveal lined relative border-2 border-ink p-5 shadow-[8px_8px_0_var(--color-ink)] sm:p-9">
          <h2 id="process-title" className="font-hand text-[clamp(1.9rem,4.5vw,2.8rem)] font-bold leading-none text-red">
            {data.title}
          </h2>

          <p className="mt-4 max-w-[40rem] border border-ink bg-white p-4 leading-relaxed">{data.intro}</p>

          <p className="mt-7 inline-block border border-ink bg-paper px-3 py-1 text-xs font-bold tracking-wide">
            {data.badge}
          </p>

          <ol className="mt-7 grid grid-cols-2 gap-x-5 gap-y-9 lg:grid-cols-4">
            {data.steps.map((s) => (
              <li key={s.caption}>
                <Polaroid
                  src={s.image}
                  alt={s.alt}
                  ratio="1 / 0.92"
                  rotate={s.rotate}
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="p-2! pb-3!"
                >
                  <span className="font-hand text-[0.95rem] font-bold leading-tight">{s.caption}</span>
                </Polaroid>
              </li>
            ))}
          </ol>

          <hr className="my-9 border-0 border-t-2 border-dashed border-ink" />

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-hand text-2xl font-bold">{c.title}</h3>
            <span className="border border-ink bg-white px-3 py-1 text-sm">{c.hint}</span>
          </div>

          <div className="mt-5">
            <CompareSlider
              beforeLabel={c.before.label}
              afterLabel={c.after.label}
              before={<Photo src={c.before.image} alt={c.before.alt} ratio="16 / 8.2" sizes="(min-width: 1024px) 1100px, 100vw" className="h-full!" />}
              after={<Photo src={c.after.image} alt={c.after.alt} ratio="16 / 8.2" sizes="(min-width: 1024px) 1100px, 100vw" className="h-full!" />}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
