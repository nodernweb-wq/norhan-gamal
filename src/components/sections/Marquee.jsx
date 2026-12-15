export default function Marquee({ data }) {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {data.items.map((t) => (
        <li key={t} className="flex items-center whitespace-nowrap font-display text-2xl uppercase tracking-wide sm:text-3xl">
          <span className="px-6">{t}</span>
          <svg aria-hidden="true" viewBox="0 0 24 24" className="spin-slow h-6 w-6 fill-pink stroke-ink" strokeWidth="1.5" strokeLinejoin="round">
            <path d="M12 1 L14.5 9.5 L23 12 L14.5 14.5 L12 23 L9.5 14.5 L1 12 L9.5 9.5 Z" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee overflow-hidden border-b-2 border-ink bg-lime py-3 [contain:paint]" role="region" aria-label="Services">
      <div className="marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
