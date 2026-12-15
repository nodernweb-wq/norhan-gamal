import Polaroid from "../Polaroid";
import SectionTitle from "../SectionTitle";
import FolderCard from "../FolderCard";
import { Slide, Thumb } from "../Media";

const safe = (s) => String(s).replace(/[^a-z0-9-]/gi, "");

export default function Work({ data }) {
  // فلترة بـ CSS فقط (radio + :has) => صفر JavaScript
  const css = data.filters
    .filter((f) => f.id !== "all")
    .map((f) => {
      const id = safe(f.id);
      return (
        `#${data.id}:has(#f-${id}:checked) .work-card:not([data-cat~="${id}"]){display:none}` +
        `#${data.id}:has(#f-${id}:checked) .work-card[data-cat~="${id}"]{animation:card-in .55s cubic-bezier(.34,1.56,.64,1) backwards}`
      );
    })
    .join("");

  return (
    <section id={data.id} aria-labelledby="work-title" className="border-b-2 border-ink">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10">
        <SectionTitle id="work-title" color="pink" arrow>
          {data.title}
        </SectionTitle>

        <div role="radiogroup" aria-label="Filter work" className="mt-9 flex flex-wrap gap-3">
          {data.filters.map((f) => (
            <span key={f.id} className="relative">
              <input
                type="radio"
                name="work-filter"
                id={`f-${safe(f.id)}`}
                defaultChecked={f.id === "all"}
                className="peer sr-only"
              />
              <label
                htmlFor={`f-${safe(f.id)}`}
                className="block cursor-pointer select-none border-2 border-ink bg-white px-4 py-1.5 text-sm font-bold shadow-[3px_3px_0_var(--color-ink)] transition-[translate,box-shadow,background-color] duration-150 hover:-translate-y-0.5 peer-checked:bg-ink peer-checked:text-cream peer-checked:shadow-[3px_3px_0_var(--color-pink)] peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pink"
              >
                {f.label}
              </label>
            </span>
          ))}
        </div>

        <ul className="mt-16 grid grid-cols-1 items-start gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-12">
          {data.items.map((it) => {
            // أول عنصر في الـ Folder هو صورة الكارت نفسها، وبعدها الـ media
            const items = [{ type: "image", src: it.image, alt: it.alt }, ...(it.media || [])];
            const count = items.length;
            return (
              <li
                key={it.id}
                data-cat={it.cats.join(" ")}
                className="work-card lg:mt-[var(--off,0px)] lg:[grid-column:span_var(--span)]"
                style={{ "--span": it.span, ...(it.offset ? { "--off": `${it.offset}px` } : {}) }}
              >
                <FolderCard
                  id={it.id}
                  title={it.title}
                  meta={it.meta}
                  slides={items.map((m, i) => <Slide key={i} m={m} />)}
                  thumbs={items.map((m, i) => <Thumb key={i} m={m} />)}
                  captions={items.map((m) => m.caption || "")}
                >
                  <Polaroid
                    src={it.image}
                    alt={it.alt}
                    ratio={it.ratio}
                    rotate={it.rotate}
                    badge={it.badge}
                    tab={`FOLDER · ${count}`}
                    hint="Open folder ↗"
                    sizes={`(min-width: 1024px) ${Math.round((it.span / 12) * 100)}vw, (min-width: 640px) 50vw, 100vw`}
                    className="folder pb-5"
                  >
                    <h3 className="text-[0.95rem] font-bold leading-snug">{it.title}</h3>
                    <p className="text-sm leading-snug text-ink/70">{it.meta}</p>
                  </Polaroid>
                </FolderCard>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
