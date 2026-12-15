// أيقونات خطية (SVG inline). كل shape عليه pathLength=1 عشان أنيميشن الرسم.
const common = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
const P = (props) => <path pathLength="1" {...props} />;

const icons = {
  set: (
    <>
      <P d="M6 7 H58" />
      <P d="M10 7 C11 26 8 40 5 56" />
      <P d="M54 7 C53 26 56 40 59 56" />
      <P d="M24 28 H40 V40 H24 Z" />
      <P d="M21 40 H43 V46 H21 Z" />
      <P d="M24 46 V56 M40 46 V56" />
    </>
  ),
  interior: (
    <>
      <P d="M8 32 L32 10 L56 32" />
      <P d="M13 28 V56 H51 V28" />
      <P d="M26 56 V40 C26 34 38 34 38 40 V56" />
      <P d="M32 10 V4" />
    </>
  ),
  fashion: (
    <>
      <circle pathLength="1" cx="16" cy="8" r="3.5" />
      <P d="M16 12 V18" />
      <P d="M9 18 H23 L21 36 H11 Z" />
      <P d="M16 36 V56 M10 56 H22" />
      <P d="M33 42 L35 26 H42 L44 40 C51 41 57 45 58 52 H33 Z" />
      <P d="M33 52 H58" />
    </>
  ),
  collage: (
    <>
      <circle pathLength="1" cx="13" cy="47" r="5.5" />
      <circle pathLength="1" cx="26" cy="54" r="5.5" />
      <P d="M17 43 L40 17 M29 49 L40 31" />
      <P d="M38 8 H58 V30 H42" />
      <P d="M44 15 H53 M44 21 H53" />
      <P d="M10 14 L6 10 M16 12 L16 6 M8 20 L3 20" />
    </>
  ),
  digital: (
    <>
      <rect pathLength="1" x="8" y="8" width="48" height="48" />
      <rect pathLength="1" x="14" y="14" width="36" height="36" />
      <P d="M19 34 C26 22 38 22 45 34 C38 46 26 46 19 34 Z" />
      <circle pathLength="1" cx="32" cy="34" r="4.5" />
      <P d="M32 18 V21 M22 19 L24 22 M42 19 L40 22" />
    </>
  ),
  ai: (
    <>
      <rect pathLength="1" x="8" y="10" width="48" height="44" />
      <P d="M8 20 H56" />
      <P d="M30 26 L33 35 L42 38 L33 41 L30 50 L27 41 L18 38 L27 35 Z" />
      <P d="M46 26 V33 M42.5 29.5 H49.5" />
    </>
  ),
};

export default function Icon({ name, className = "" }) {
  return (
    <svg
      viewBox="0 0 64 64"
      aria-hidden="true"
      className={`icon-draw ${className}`}
      {...common}
    >
      {icons[name]}
    </svg>
  );
}
