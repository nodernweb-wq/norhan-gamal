import SectionTitle from "../SectionTitle";
import Icon from "../Icons";

export default function Practice({ data }) {
  return (
    <section id={data.id} aria-labelledby="practice-title" className="border-b-2 border-ink">
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 lg:px-10">
        <SectionTitle id="practice-title" color="pink">
          {data.title}
        </SectionTitle>

        <ul className="reveal mt-12 grid grid-cols-2 gap-[2px] border-2 border-ink bg-ink md:grid-cols-3 lg:grid-cols-6">
          {data.items.map((it) => (
            <li key={it.title} className="practice-cell bg-white p-6 pb-8">
              <Icon name={it.icon} className="h-16 w-16 text-ink" />
              <h3 className="mt-6 font-hand text-[1.1rem] font-bold leading-tight">{it.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/80">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
