import MobileMenu from "./MobileMenu";

export default function Navbar({ nav }) {
  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink bg-cream/95 backdrop-blur-[2px]">
      <div className="mx-auto flex h-[60px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <a href="#top" className="font-display text-[1.7rem] leading-none tracking-tight" aria-label="Nourhan Gamal, back to top">
          {nav.logo}
        </a>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-sm font-bold">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  className="group relative inline-block py-1"
                  aria-current={l.active ? "true" : undefined}
                >
                  {l.label}
                  <span
                    aria-hidden="true"
                    className={`absolute -bottom-0.5 left-0 h-[3px] w-full origin-left bg-red transition-transform duration-300 ${
                      l.active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden md:block">
          <a href={nav.cta.href} className="btn rounded-full! py-1.5! text-base! font-hand tracking-wide">
            {nav.cta.label}
            <span aria-hidden="true" className="nudge">→</span>
          </a>
        </div>

        <MobileMenu links={nav.links} cta={nav.cta} />
      </div>
      <span aria-hidden="true" className="progress absolute -bottom-[2px] left-0 h-[4px] w-full bg-pink" />
    </header>
  );
}
