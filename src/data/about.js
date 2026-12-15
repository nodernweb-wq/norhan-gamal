// ─────────────────────────────────────────────────────────────
// سكشن About
// skills.color: lime | white | sky | mint | pink
// timeline.more: أضف هنا باقي الأحداث (بتظهر لما العميلة تدوس See full timeline)
// ─────────────────────────────────────────────────────────────

const about = {
  id: "about",
  title: "About Nourhan",
  studio: {
    image: "/images/about/studio-table.jpg",
    alt: "Nourhan Gamal's studio table in Cairo with brushes, paint swatches, sketchbook and mood board",
    caption: "Studio table · Cairo",
  },
  quote:
    "“I love everything related to design and interior design. I am passionate about photography and the power of visual art, and curious about art and design history, different cultures and places around the world. I enjoy content formatting, color combinations and finding creative ways to tell a story.”",
  timeline: {
    label: "Timeline + Credits",
    items: [
      { date: "2011 to 2016", text: "Bachelor in Interior Design, The High Institute of Applied Arts, 6th of October City" },
      { date: "Aug 2016", text: "Instructor, Studio 34 (co-working space and courses center), architectural rendering and free-hand drawing" },
      { date: "Apr 2017", text: "Interior designer and art director, Abdrabbohs + Partners" },
      { date: "Jul 2017", text: "Graphic designer, TON magazine" },
      { date: "Oct 2017", text: "Free studies, Faculty of Fine Arts, Helwan University" },
      { date: "Apr 2018", text: "Interior designer, Inspiration (Arwa Mohsen)" },
      { date: "Jul 2018", text: "Instructor, Mariam Gallery and Bookstore" },
      { date: "Aug 2018", text: "Stylist, 5 of Dreem Cake ads" },
    ],
    moreLabel: "See full timeline",
    more: [], // مثال: { date: "Dec 2018", text: "Set design and art direction, CASIO LK-265 video ad" }
  },
  courses: {
    title: "Courses + Workshops",
    items: [
      "Animated Collage with After Effects (Mar 2020)",
      "Shoe Design Course (Feb 2020)",
      "Art Direction and Still Life Composition (Nov 2019)",
      "Scenographic Photography (Oct 2019)",
      "Fashion Clash workshop (2013 to 2014)",
    ],
  },
  skills: {
    title: "Skills + Languages",
    items: [
      { label: "Creative thinking", color: "lime" },
      { label: "Concept creation", color: "white" },
      { label: "Mood boards", color: "sky" },
      { label: "Set design", color: "white" },
      { label: "Fashion styling", color: "mint" },
      { label: "Sketching", color: "white" },
      { label: "Character design", color: "lime" },
      { label: "Photoshop", color: "white" },
      { label: "Illustrator", color: "white" },
      { label: "Presentation skills", color: "sky" },
      { label: "Arabic · English", color: "pink" },
    ],
  },
  // صورة الـ About الملونة بتتعمل من صورة الـ Hero بالـ CSS (مفيش ملف إضافي)
  portrait: {
    src: "/images/nourhan/hero.png",
    alt: "Portrait of Nourhan Gamal, art director and interior designer from Cairo",
  },
};

export default about;
