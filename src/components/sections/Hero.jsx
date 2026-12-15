
import Image from "next/image";
import Polaroid from "../Polaroid";

const tagColors = { sky: "bg-sky", lime: "bg-lime" };

export default function Hero({ data }) {
  const letters = [...data.name];
  const [tagA, ...tagRest] = data.tags;

  const tag = (t, i) => (
    <div key={t.label} className="floaty" style={{ "--d": `${i * 0.8}s` }}>
      <span
        className={`hero-tag torn block px-6 py-6 text-sm font-bold leading-snug md:w-[9.5rem] md:px-5 ${tagColors[t.color]}`}
        style={{ rotate: i ? "1.5deg" : "-1deg" }}
      >
        {t.label}
      </span>
    </div>
  );

  const arrow = (
    <svg
      aria-hidden="true"
      viewBox="0 0 70 40"
      className="h-10 w-16 hidden shrink-0 fill-none stroke-ink md:block"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path
        pathLength="1"
        className="draw"
        style={{ "--d": "1.6s" }}
        d="M4 6 C20 30 42 32 64 24 M54 16 L65 24 L55 32"
      />
    </svg>
  );

  return (
    <section
      id="top"
      className="hero relative flex min-h-[calc(100svh-var(--nav-h))] flex-col overflow-hidden border-b-2 border-ink"
    >
      {/* Desktop Crown */}
      <svg
        aria-hidden="true"
        viewBox="0 0 40 40"
        className="wiggle absolute right-[8%] top-[9%] hidden h-14 w-14 fill-none stroke-ink md:block"
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <path d="M4 32 L6 12 L14 22 L20 8 L26 22 L34 12 L36 32 Z" />
        <path d="M4 36 H36" />
      </svg>

      <div className="hero-inner mx-auto w-full max-w-[1280px] px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-8 lg:px-10">
        {/* Desktop title - hidden on mobile using CSS */}
        <h1 className="hero-title relative z-0 font-display text-[2.1rem] leading-[0.8] tracking-[-0.02em] md:text-[clamp(6rem,24vw,16.5rem)]">
          <span aria-hidden="true" className="block whitespace-nowrap">
            {letters.map((c, i) => (
              <span key={i} className="letter" style={{ "--i": i }}>
                {c}
              </span>
            ))}
          </span>
          <span className="sr-only">{data.h1Hidden}</span>
        </h1>

        <div className="hero-grid grid items-start gap-8 md:grid-cols-12">
          {/* Portrait collage */}
          <div
            className="hero-visual pop-in relative order-first mx-auto mt-3 w-full max-w-[560px] md:order-last md:mt-0 md:col-span-5 md:-mt-[9.5rem] md:max-w-none"
            style={{ "--d": "0.35s" }}
          >
            {/* Mobile Crown */}
            <svg
              aria-hidden="true"
              viewBox="0 0 40 40"
              className="wiggle absolute -top-[2%] right-[6%] z-30 h-12 w-12 fill-none stroke-ink md:hidden"
              strokeWidth="2.2"
              strokeLinejoin="round"
              strokeLinecap="round"
            >
              <path d="M4 32 L6 12 L14 22 L20 8 L26 22 L34 12 L36 32 Z" />
              <path d="M4 36 H36" />
            </svg>

            <div className="relative aspect-[1/1.12]">
              <div className="blob absolute inset-x-[2%] bottom-[2%] top-[14%] bg-pink" />

              <Image
                src={data.portrait.src}
                alt={data.portrait.alt}
                width={data.portrait.width}
                height={data.portrait.height}
                priority
                fetchPriority="high"
                sizes="(min-width: 1024px) 30vw, 76vw"
                className="cutout absolute right-[3%] top-[3%] z-10 h-auto w-[76%]"
              />

              {/* Sticker */}
              <div className="sticker absolute left-[2%] top-[6%] z-20 grid h-[28%] w-[28%] min-h-[68px] min-w-[68px] place-items-center rounded-full border-2 border-ink bg-lime p-1 text-center font-hand text-[clamp(.62rem,1.75svh,1rem)] font-bold leading-tight shadow-[3px_3px_0_var(--color-ink)] md:h-[24%] md:w-[24%] md:min-h-[96px] md:min-w-[96px] md:p-3 md:text-[clamp(.8rem,1.9vw,1.15rem)]">
                {data.sticker}
              </div>

              {/* First Polaroid */}
              <div
                className="floaty absolute -left-[4%] bottom-[7%] z-20 w-[41%]"
                style={{ "--d": "0.4s" }}
              >
                <Polaroid
                  reveal={false}
                  src={data.polaroids[0].image}
                  alt={data.polaroids[0].alt}
                  ratio="1 / 0.9"
                  sizes="(min-width: 1024px) 14vw, 30vw"
                  rotate={-4}
                  className="p-2! pb-3!"
                >
                  <span className="text-base md:text-sm">
                    {data.polaroids[0].caption}
                  </span>
                </Polaroid>
              </div>

              {/* Second Polaroid */}
              <div
                className="floaty absolute -right-[2%] bottom-0 z-20 w-[34%]"
                style={{ "--d": "1.2s" }}
              >
                <Polaroid
                  reveal={false}
                  src={data.polaroids[1].image}
                  alt={data.polaroids[1].alt}
                  ratio="1 / 0.95"
                  sizes="(min-width: 1024px) 12vw, 26vw"
                  rotate={2}
                  className="p-2! pb-3!"
                >
                  <span className="text-base md:text-sm">
                    {data.polaroids[1].caption}
                  </span>
                </Polaroid>
              </div>
            </div>
          </div>

          {/* Text content */}
          <div className="hero-text md:col-span-7 md:pt-10">
            <div
              className="pop-in flex items-center gap-4"
              style={{ "--d": "0.5s" }}
            >
              <span
                lang="ar"
                dir="rtl"
                className="hero-arabic inline-block border border-ink/70 bg-paper px-3 py-1 text-xl text-red shadow-[2px_2px_0_rgb(21_21_21/0.25)] md:-rotate-2"
              >
                {data.arabicName}
              </span>

              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="spin-slow h-8 w-8 fill-none stroke-ink"
                strokeWidth="1.8"
                strokeLinejoin="round"
              >
                <path d="M12 2 L14.6 9 L22 9.4 L16.2 14 L18.2 21.4 L12 17.4 L5.8 21.4 L7.8 14 L2 9.4 L9.4 9 Z" />
              </svg>
            </div>

            <p
              className="hero-role pop-in mt-6 max-w-[25ch] font-hand text-[clamp(1.7rem,4vw,2.5rem)] font-bold leading-[1.3] max-md:underline max-md:decoration-red max-md:decoration-[4px] max-md:underline-offset-[6px] max-md:[text-decoration-skip-ink:none] md:leading-[1.15]"
              style={{ "--d": "0.6s" }}
            >
              {data.role}
            </p>

            <svg
              aria-hidden="true"
              viewBox="0 0 400 14"
              preserveAspectRatio="none"
              className="mt-1 hidden h-3 w-[min(100%,430px)] fill-none stroke-red md:block"
              strokeWidth="3.4"
              strokeLinecap="round"
            >
              <path
                pathLength="1"
                className="draw"
                style={{ "--d": "1.1s" }}
                d="M3 9 C70 3 150 13 250 7 S365 4 397 7"
              />
            </svg>

            <p
              className="hero-intro pop-in mt-7 max-w-[34rem] border-2 border-ink bg-white p-4 shadow-hard"
              style={{ "--d": "0.75s" }}
            >
              {data.intro}
            </p>

            <div
              className="hero-actions pop-in mt-7 flex flex-wrap gap-4"
              style={{ "--d": "0.9s" }}
            >
              {data.buttons.map((b) => (
                <a
                  key={b.label}
                  href={b.href}
                  className={`btn ${b.variant === "dark" ? "btn-dark" : ""}`}
                >
                  {b.label}
                </a>
              ))}
            </div>

            {/* Tags */}
            <div className="hero-tags mt-9 flex flex-wrap items-center gap-3 md:gap-5">
              {tag(tagA, 0)}

              <div className="contents">
                {tagRest.map((t, i) => tag(t, i + 1))}
                {arrow}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
