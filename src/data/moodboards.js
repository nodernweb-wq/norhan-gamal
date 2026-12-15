// ─────────────────────────────────────────────────────────────
// سكشن Mood boards
// colors: خمس ألوان (hex) بتظهر كـ swatches
// ─────────────────────────────────────────────────────────────

const moodboards = {
  id: "moodboards",
  title: "Mood boards",
  hint: "Swipe / scroll boards ->",
  items: [
    {
      title: "Japandi",
      text: "Japanese and Scandinavian design, blended.",
      image: "/images/work/residential-reception.jpg",
      alt: "Japandi mood board: warm wood interior with a curved sofa",
      colors: ["#f3ead9", "#e3d5bb", "#9ccfc4", "#d8d3c8", "#151515"],
      rotate: -1,
    },
    {
      title: "Scandinavian",
      text: "Minimalism, simplicity and functionality.",
      image: "/images/work/office-set.jpg",
      alt: "Scandinavian mood board: bright minimal home office",
      colors: ["#ffffff", "#f3ead9", "#a8cdf2", "#9ccfc4", "#151515"],
      rotate: 0.8,
    },
    {
      title: "Art Deco",
      text: "Born in France just before World War I.",
      image: "/images/work/play-white-heart.jpg",
      alt: "Art Deco mood board: theatrical period interior in deep reds",
      colors: ["#151515", "#efe3b0", "#d63a2a", "#f3ead9", "#9ccfc4"],
      rotate: -0.6,
    },
    {
      title: "Memphis",
      text: "A design movement that began in Milan in 1981.",
      image: "/images/work/footwear-design.jpg",
      alt: "Memphis mood board: playful pink and mint shoe design",
      colors: ["#e5197f", "#d4e83c", "#a8cdf2", "#d63a2a", "#151515"],
      rotate: 1.2,
    },
    {
      title: "Terra Roza",
      text: "Warm terracotta and rose tones.",
      image: "/images/work/ai-concept.jpg",
      alt: "Terra Roza mood board: terracotta desert with a rose pink dress",
      colors: ["#d63a2a", "#e5197f", "#e7dac0", "#f3ead9", "#151515"],
      rotate: -0.9,
    },
  ],
};

export default moodboards;
