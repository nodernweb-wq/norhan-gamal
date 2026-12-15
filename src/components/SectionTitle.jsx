const colors = {
  pink: "bg-pink text-ink",
  lime: "bg-lime text-ink",
  sky: "bg-sky text-ink",
};

// عنوان السكشن. الـ wrapper بيعمل stamp-animation، والـ h2 بيعمل torn-edge boil
export default function SectionTitle({
  children,
  color = "pink",
  arrow = false,
  box = false,
  rotate = -1,
  id,
  className = "",
}) {
  return (
    <div className={`flex flex-wrap items-center gap-5 ${className}`}>
      <div className="reveal-stamp" style={{ rotate: `${rotate}deg` }}>
        {box ? (
          <h2
            id={id}
            className="title-chip border-2 border-ink bg-white px-6 py-3 text-[clamp(2rem,6vw,3.4rem)] shadow-hard"
          >
            {children}
          </h2>
        ) : (
          <h2
            id={id}
            className={`torn title-chip px-7 py-4 text-[clamp(2rem,6vw,3.4rem)] ${colors[color]}`}
          >
            {children}
          </h2>
        )}
      </div>
      {arrow ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 60 24"
          className="nudge h-6 w-14 fill-none stroke-ink"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M2 12 H56 M46 3 L57 12 L46 21" />
        </svg>
      ) : null}
    </div>
  );
}
