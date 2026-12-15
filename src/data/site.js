// ─────────────────────────────────────────────────────────────
// الإعدادات العامة + الـ SEO + الـ Navbar
// (لوحة التحكم: صفحة "Site / SEO")
// ─────────────────────────────────────────────────────────────

const site = {
  // غيّر الدومين هنا (أو من متغير البيئة NEXT_PUBLIC_SITE_URL)
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://nourhangamal.com",

  name: "Nourhan Gamal",
  shortName: "nourhan",
  arabicName: "نورهان جمال",
  locale: "en_US",
  email: "nourhangamal133@gmail.com",

  seo: {
    title: "Nourhan Gamal (نورهان جمال) | Art Director & Interior Designer in Cairo",
    description:
      "Nourhan Gamal (نورهان جمال) is a Cairo, Egypt based art director, interior designer and visual artist. Set design for TV and ads, interiors, fashion and footwear, collage and digital art.",
    ogImage: "/images/og-cover.jpg", // ضع الصورة هنا (1200x630)
    twitterHandle: "",
    keywords: [
      // ── الاسم بكل الصيغ والأخطاء الإملائية الشائعة ──
      "Nourhan Gamal",
      "Nourhan Gamal portfolio",
      "Nourhan Gamal Cairo",
      "Nourhan Gamal Egypt",
      "Nourhan Gamal art director",
      "Nourhan Gamal interior designer",
      "Nourhan Gamal designer",
      "Nourhan Gamal artist",
      "Norhan Gamal",
      "Noorhan Gamal",
      "Nurhan Gamal",
      "Nourhan Jamal",
      "Norhan Gamal interior designer",
      "nourhan.gamaal",
      "nourhangamal7",
      "nourhan portfolio",
      "Nourhan Gamal Behance",
      "Nourhan Gamal Instagram",
      "نورهان جمال",
      "نورهان جمال مصممة ديكور",
      "نورهان جمال مديرة فنية",
      "نورهان جمال فنانة",
      "نورهان جمال القاهرة",
      "نورهان جمال مصر",
      "نورهان جمال بورتفوليو",
      "نورهان جمال ديكور داخلي",
      "نورهان جمال سينوغرافيا",
      // ── المجال بالإنجليزي ──
      "art director Cairo",
      "art director Egypt",
      "interior designer Cairo",
      "interior designer Egypt",
      "interior design Cairo",
      "set designer Egypt",
      "set design Cairo",
      "TV set design Egypt",
      "ad set design Egypt",
      "production designer Cairo",
      "scenography Egypt",
      "stage design Egypt",
      "visual artist Cairo",
      "visual artist Egypt",
      "collage artist Egypt",
      "digital collage artist",
      "digital painting Egypt",
      "character design Egypt",
      "fashion stylist Cairo",
      "shoe design Egypt",
      "footwear designer Egypt",
      "mood board design",
      "Egyptian designer portfolio",
      "female art director Egypt",
      "CASIO Middle East set design",
      "AI assisted art direction",
      "mural artist Cairo",
      // ── المجال بالعربي ──
      "مصممة ديكور داخلي",
      "مصممة ديكور في القاهرة",
      "مصممة ديكور مصرية",
      "مديرة فنية",
      "مديرة فنية مصر",
      "مصممة ديكورات",
      "مصممة مناظر",
      "سينوغرافيا مصر",
      "تصميم ديكور اعلانات",
      "فنانة تشكيلية مصرية",
      "كولاج فني",
      "تصميم احذية",
      "مصممة جرافيك",
      "ستايليست مصر",
      "تصميم داخلي القاهرة",
    ],
  },

  // الاسم بصيغ تانية (بتدخل في الـ JSON-LD عشان جوجل يربط كل الصيغ بشخص واحد)
  alternateNames: ["Nourhan Gamal", "Norhan Gamal", "Noorhan Gamal", "نورهان جمال", "nourhan.gamaal"],

  // معلومات الـ Schema.org (Person)
  person: {
    jobTitle: ["Art Director", "Interior Designer", "Visual Artist", "Set Designer"],
    city: "Cairo",
    country: "EG",
    knowsAbout: [
      "Art direction",
      "Interior design",
      "Set design",
      "Scenography",
      "Fashion styling",
      "Footwear design",
      "Collage",
      "Digital art",
      "Character design",
      "Mood boards",
    ],
    alumniOf: "The High Institute of Applied Arts, 6th of October City",
  },

  // روابط السوشيال (بتظهر في السكشن الأخير وفي الـ JSON-LD)
  socials: {
    instagram: "https://www.instagram.com/nourhan.gamaal",
    behance: "https://www.behance.net/nourhangamal7",
  },

  nav: {
    logo: "nourhan",
    links: [
      { label: "Work", href: "#work", active: true },
      { label: "Practice", href: "#practice" },
      { label: "About", href: "#about" },
      { label: "Contact", href: "#contact" },
    ],
    cta: { label: "Let's talk", href: "#contact" },
  },

  footer: { text: "Nourhan Gamal · Cairo, Egypt" },
};

export default site;
