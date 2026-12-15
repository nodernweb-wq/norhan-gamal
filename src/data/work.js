// ─────────────────────────────────────────────────────────────
// سكشن Selected Work
// cats: التصنيفات اللي الشغل بيظهر فيها (لازم تطابق id من filters)
// media: محتوى الـ Folder (بيظهر في المودل لما العميلة تدوس على الكارت).
//   صورة الكارت (image) بتتحط أوتوماتيك كأول عنصر في المودل، فاكتب هنا الباقي بس.
//   أنواع العناصر:
//     { type: "image", src, alt, caption? }
//     { type: "video", src: "/videos/x.mp4", poster: "/images/...jpg", alt, caption? }
//     { type: "embed", url: "https://www.youtube-nocookie.com/embed/VIDEO_ID", alt, caption? }
// span: عدد الأعمدة على الشاشات الكبيرة (من 12)
// offset: إزاحة لتحت (مفيدة لشكل الـ collage)
// ─────────────────────────────────────────────────────────────

const work = {
  id: "work",
  title: "Selected Work",
  filters: [
    { id: "all", label: "All" },
    { id: "set", label: "Set design" },
    { id: "interior", label: "Interior" },
    { id: "fashion", label: "Fashion & shoes" },
    { id: "collage", label: "Collage" },
    { id: "digital", label: "Digital art" },
    { id: "ai", label: "AI" },
  ],
  items: [
    {
      id: "casio",
      title: "CASIO LK-265 video ad",
      meta: "Set design and art direction · Dec 2018",
      cats: ["set"],
      image: "/images/work/casio-lk265.jpg",
      alt: "CASIO LK-265 video ad set: a girl playing a keyboard in a warm living room, set design and art direction by Nourhan Gamal",
      ratio: "4 / 3.7",
      span: 5,
      media: [
        { type: "video", src: "/videos/casio-lk265.mp4", poster: "/images/work/casio-lk265/video-poster.jpg", alt: "CASIO LK-265 video ad, final cut", caption: "Final cut of the ad" },
        { type: "image", src: "/images/work/casio-lk265/02.jpg", alt: "CASIO LK-265 set, camera angle two" },
        { type: "image", src: "/images/work/casio-lk265/03.jpg", alt: "CASIO LK-265 set, details of the props" },
      ],
      rotate: -1.2,
    },
    {
      id: "office",
      title: "Office set, before & after",
      meta: "Set design & art direction",
      cats: ["set", "interior"],
      image: "/images/work/office-set.jpg",
      alt: "Home office set with wooden desk, plant and framed prints, set design by Nourhan Gamal",
      ratio: "4 / 3",
      span: 4,
      media: [
        { type: "image", src: "/images/work/office-set/02.jpg", alt: "Office set before preparation" },
        { type: "image", src: "/images/work/office-set/03.jpg", alt: "Office set after, wide shot" },
      ],
      rotate: 1,
      offset: 56,
    },
    {
      id: "play",
      title: 'Play "القلب الأبيض"',
      meta: "Scenography, interior and fashion design · 2019",
      cats: ["set", "fashion"],
      image: "/images/work/play-white-heart.jpg",
      alt: "Stage scenography for the play Al Qalb Al Abyad with period interior and costumes by Nourhan Gamal",
      ratio: "1 / 0.8",
      span: 3,
      media: [
        { type: "image", src: "/images/work/play-white-heart/02.jpg", alt: "Stage scenography, second scene" },
        { type: "image", src: "/images/work/play-white-heart/03.jpg", alt: "Costume and interior details" },
      ],
      rotate: 1.6,
    },
    {
      id: "residential",
      title: "Residential interior, reception",
      meta: "Private residence",
      cats: ["interior"],
      image: "/images/work/residential-reception.jpg",
      alt: "Residential reception interior with curved sofa and arched window in Cairo, interior design by Nourhan Gamal",
      ratio: "1 / 0.95",
      span: 4,
      media: [
        { type: "image", src: "/images/work/residential-reception/02.jpg", alt: "Residential reception, seating area" },
        { type: "image", src: "/images/work/residential-reception/03.jpg", alt: "Residential reception, material details" },
      ],
      rotate: -1.5,
    },
    {
      id: "footwear",
      title: "Footwear design",
      meta: "Shoe concept · New work",
      cats: ["fashion"],
      image: "/images/work/footwear-design.jpg",
      alt: "Pink and mint high heel shoe concept designed by Nourhan Gamal",
      ratio: "1 / 1.1",
      span: 3,
      media: [
        { type: "image", src: "/images/work/footwear-design/02.jpg", alt: "Footwear design, sketch" },
        { type: "image", src: "/images/work/footwear-design/03.jpg", alt: "Footwear design, side view" },
      ],
      rotate: 1.2,
      offset: 24,
    },
    {
      id: "collage-ouch",
      title: 'Digital collage "OUCH!"',
      meta: "Collage · Red car & rose",
      cats: ["collage", "digital"],
      image: "/images/work/collage-ouch.jpg",
      alt: "Digital collage OUCH by Nourhan Gamal with a red vintage car, a woman holding a rose and torn newspaper",
      ratio: "4 / 3.3",
      span: 5,
      media: [
        { type: "image", src: "/images/work/collage-ouch/02.jpg", alt: "OUCH collage, detail" },
        { type: "image", src: "/images/work/collage-ouch/03.jpg", alt: "OUCH collage, process" },
      ],
      rotate: 1.4,
      offset: -12,
    },
    {
      id: "character",
      title: "Character design & digital painting",
      meta: "Digital art · Portrait study",
      cats: ["digital"],
      image: "/images/work/character-painting.jpg",
      alt: "Digital portrait painting with bold brush strokes, character design by Nourhan Gamal",
      ratio: "4 / 2.9",
      span: 6,
      media: [
        { type: "image", src: "/images/work/character-painting/02.jpg", alt: "Character painting, close up" },
        { type: "image", src: "/images/work/character-painting/03.jpg", alt: "Character painting, color study" },
      ],
      rotate: -1,
    },
    {
      id: "ai-concept",
      title: "AI-assisted concept image",
      meta: "AI-assisted · Art-directed spatial study",
      cats: ["ai"],
      image: "/images/work/ai-concept.jpg",
      alt: "AI-assisted concept image of a woman in a flowing pink dress inside a concrete arch near the pyramids, art directed by Nourhan Gamal",
      ratio: "4 / 2.7",
      span: 6,
      media: [
        { type: "image", src: "/images/work/ai-concept/02.jpg", alt: "AI-assisted concept, second variation" },
        { type: "image", src: "/images/work/ai-concept/03.jpg", alt: "AI-assisted concept, art direction notes" },
      ],
      rotate: 0.8,
      badge: "AI-assisted",
    },
  ],
};

export default work;
