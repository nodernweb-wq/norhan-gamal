// ─────────────────────────────────────────────────────────────
// سكشن الـ Hero (أول الصفحة)
// ─────────────────────────────────────────────────────────────

const hero = {
  name: "nourhan", // الكلمة الكبيرة
  // نص مخفي بصريًا (للـ SEO ولقارئ الشاشة) جوه الـ H1
  h1Hidden: "Nourhan Gamal, Art Director, Interior Designer and Visual Artist in Cairo, Egypt",
  arabicName: "نورهان جمال",
  role: "Art Director / Interior Designer / Visual Artist",
  intro: "Cairo, Egypt. Sets, spaces, fashion, collage.",
  buttons: [
    { label: "See my work", href: "#work", variant: "dark" },
    { label: "Let's talk", href: "#contact", variant: "light" },
  ],
  tags: [
    { label: "Stage & TV Sets", color: "sky" },
    { label: "Interiors & Collage", color: "lime" },
  ],
  sticker: "Call it Art Addict",

  // صورة العميلة (PNG شفاف) – موجودة في public/images/nourhan/hero.png
  portrait: {
    src: "/images/nourhan/hero.png",
    width: 1208,
    height: 1302,
    alt: "Nourhan Gamal (نورهان جمال), Cairo based art director and interior designer, smiling in a pink hijab and a mint striped suit",
  },

  polaroids: [
    {
      caption: "Set: CASIO",
      image: "/images/work/casio-lk265.jpg",
      alt: "CASIO LK-265 set designed by Nourhan Gamal",
    },
    {
      caption: "Cairo Space",
      image: "/images/work/residential-reception.jpg",
      alt: "Residential reception interior in Cairo designed by Nourhan Gamal",
    },
  ],
};

export default hero;
