// وصف صفحات لوحة التحكم: كل section ليه صفحة وبتعدّل مفتاح من src/data (Firestore)
// أنواع الحقول: text | multiline | number | select | bool | strlist (سطر لكل عنصر) | photo | url | video | yt
//               colors | cats | obj | list     (photo: self:true + map لأسماء الحقول في العنصر)

const uid = () => Math.random().toString(36).slice(2, 8);
const rot = () => Math.round((Math.random() * 4 - 2) * 10) / 10; // ميلان عشوائي بسيط للـ polaroid

const COLORS = [
  { value: "lime", label: "أخضر ليموني" },
  { value: "white", label: "أبيض" },
  { value: "sky", label: "سماوي" },
  { value: "mint", label: "نعناعي" },
  { value: "pink", label: "وردي" },
];
const SPANS = [3, 4, 5, 6, 8, 12].map((n) => ({ value: n, label: `${n} من 12 ${n <= 3 ? "(صغير)" : n >= 8 ? "(كبير)" : ""}` }));
const VARIANTS = [{ value: "dark", label: "غامق" }, { value: "light", label: "فاتح" }];
const photo = (label, extra = {}) => ({ type: "photo", self: true, label, ...extra });
const keyedPhoto = (key, label, extra = {}) => ({ ...photo(label, extra), self: false, key });

// عناصر الـ Folder (تظهر في المودل بعد صورة الكارت)
const mediaItem = {
  itemTitle: (m) => ({ image: "صورة", video: "فيديو", embed: "يوتيوب" }[m.type] || "ملف") + (m.caption ? ` — ${m.caption}` : ""),
  blank: () => ({ type: "image", src: "", alt: "", caption: "" }),
  fields: [
    { key: "type", type: "select", label: "نوع المحتوى", options: [{ value: "image", label: "صورة" }, { value: "video", label: "فيديو (mp4)" }, { value: "embed", label: "فيديو يوتيوب" }] },
    photo("الصورة", { when: (m) => m.type === "image" }),
    { key: "src", type: "video", label: "ملف الفيديو (حد أقصى 100 ميجا)", when: (m) => m.type === "video" },
    { key: "poster", type: "url", label: "صورة غلاف للفيديو (اختياري)", when: (m) => m.type === "video" },
    { key: "url", type: "yt", label: "رابط فيديو يوتيوب", when: (m) => m.type === "embed" },
    { key: "alt", type: "text", label: "وصف المحتوى (Alt)", when: (m) => m.type !== "image" },
    { key: "caption", type: "text", label: "تعليق تحت المحتوى (اختياري)" },
  ],
};

// قسم فيه عنوان + قائمة صور (collage / ai / walls)
const gallery = (label, extraFields, blank) => ({
  key: "items", type: "list", label, addLabel: "إضافة صورة", itemTitle: (i) => i.caption || i.alt?.slice(0, 40) || "صورة جديدة",
  blank: () => ({ image: "", alt: "", ratio: "1 / 1", rotate: rot(), ...blank }),
  fields: [photo("الصورة", { hint: "بتاخد نفس أبعاد الصورة المرفوعة", map: { src: "image", alt: "alt", ratio: "ratio" } }), ...extraFields],
});

export const SECTIONS = [
  {
    id: "general", title: "الإعدادات العامة و SEO", icon: "⚙️", desc: "الاسم، الإيميل، السوشيال، وبيانات محركات البحث", keys: ["site"],
    fields: [{ key: "site", type: "obj", fields: [
      { key: "name", type: "text", label: "الاسم (إنجليزي)" },
      { key: "arabicName", type: "text", label: "الاسم بالعربي", dir: "rtl" },
      { key: "shortName", type: "text", label: "الاسم المختصر" },
      { key: "email", type: "text", label: "الإيميل" },
      { key: "socials", type: "obj", label: "روابط السوشيال", fields: [
        { key: "instagram", type: "text", label: "Instagram" },
        { key: "behance", type: "text", label: "Behance" },
      ] },
      { key: "seo", type: "obj", label: "محركات البحث (SEO)", fields: [
        { key: "title", type: "text", label: "عنوان الصفحة في جوجل" },
        { key: "description", type: "multiline", label: "وصف الصفحة في جوجل" },
        { key: "keywords", type: "strlist", label: "الكلمات المفتاحية (كلمة في كل سطر)", rows: 14 },
        { key: "ogImage", type: "url", label: "صورة المشاركة على السوشيال (1200×630)" },
        { key: "twitterHandle", type: "text", label: "حساب تويتر (اختياري، @name)" },
      ] },
      { key: "alternateNames", type: "strlist", label: "صيغ الاسم البديلة (لجوجل)" },
      { key: "person", type: "obj", label: "بيانات الشخص", fields: [
        { key: "jobTitle", type: "strlist", label: "المسميات الوظيفية" },
        { key: "city", type: "text", label: "المدينة" },
        { key: "knowsAbout", type: "strlist", label: "مجالات الخبرة" },
        { key: "alumniOf", type: "text", label: "الجامعة / المعهد" },
      ] },
    ] }],
  },
  {
    id: "menu", title: "القائمة والفوتر", icon: "🧭", desc: "الـ Navbar والفوتر", keys: ["site"],
    fields: [{ key: "site", type: "obj", fields: [
      { key: "nav", type: "obj", label: "القائمة العلوية", fields: [
        { key: "logo", type: "text", label: "اللوجو (نص)" },
        { key: "links", type: "list", fixed: true, label: "الروابط", itemTitle: (l) => l.label, fields: [{ key: "label", type: "text", label: "الاسم" }] },
        { key: "cta", type: "obj", label: "الزر", fields: [{ key: "label", type: "text", label: "النص" }] },
      ] },
      { key: "footer", type: "obj", label: "الفوتر", fields: [{ key: "text", type: "text", label: "النص" }] },
    ] }],
  },
  {
    id: "hero", title: "الواجهة الرئيسية (Hero)", icon: "🏠", desc: "الاسم الكبير، الصورة، الأزرار والـ polaroids", keys: ["hero"],
    fields: [{ key: "hero", type: "obj", fields: [
      { key: "name", type: "text", label: "الكلمة الكبيرة" },
      { key: "arabicName", type: "text", label: "الاسم بالعربي", dir: "rtl" },
      { key: "role", type: "text", label: "المسمى الوظيفي" },
      { key: "intro", type: "text", label: "جملة تعريفية" },
      { key: "h1Hidden", type: "multiline", label: "عنوان H1 المخفي (للـ SEO)", hint: "بيظهر لجوجل فقط" },
      { key: "sticker", type: "text", label: "نص الاستيكر" },
      { key: "buttons", type: "list", fixed: true, label: "الأزرار", itemTitle: (b) => b.label, fields: [
        { key: "label", type: "text", label: "النص" }, { key: "variant", type: "select", label: "الشكل", options: VARIANTS },
      ] },
      { key: "tags", type: "list", label: "التاجز", addLabel: "إضافة تاج", itemTitle: (t) => t.label, blank: () => ({ label: "", color: "lime" }), fields: [
        { key: "label", type: "text", label: "النص" }, { key: "color", type: "select", label: "اللون", options: COLORS },
      ] },
      keyedPhoto("portrait", "صورتها (PNG شفاف)", { map: { src: "src", alt: "alt", width: "width", height: "height" } }),
      { key: "polaroids", type: "list", fixed: true, label: "الـ Polaroids الصغيرة", itemTitle: (p) => p.caption, fields: [
        { key: "caption", type: "text", label: "الكابشن" }, photo("الصورة", { map: { src: "image", alt: "alt" } }),
      ] },
    ] }],
  },
  {
    id: "marquee", title: "الشريط المتحرك", icon: "➰", desc: "الكلمات اللي بتلف بين الـ Hero والـ Work", keys: ["marquee"],
    fields: [{ key: "marquee", type: "obj", fields: [{ key: "items", type: "strlist", label: "الكلمات (كلمة في كل سطر)" }] }],
  },
  {
    id: "work", title: "Selected Work", icon: "🗂️", desc: "الشغل (كل كارت فولدر بصور وفيديوهات)", keys: ["work"],
    fields: [{ key: "work", type: "obj", fields: [
      { key: "title", type: "text", label: "عنوان القسم" },
      { key: "filters", type: "list", fixedFirst: true, label: "التصنيفات (أزرار الفلتر)", addLabel: "إضافة تصنيف", itemTitle: (f) => f.label,
        blank: () => ({ id: "f" + uid(), label: "" }), fields: [{ key: "label", type: "text", label: "الاسم" }] },
      { key: "items", type: "list", label: "الأعمال", addLabel: "إضافة عمل", itemTitle: (w) => w.title || "عمل جديد",
        blank: () => ({ id: "w" + uid(), title: "", meta: "", cats: [], image: "", alt: "", ratio: "4 / 3", span: 4, media: [], rotate: rot() }),
        fields: [
          { key: "title", type: "text", label: "اسم العمل" },
          { key: "meta", type: "text", label: "سطر توضيحي (النوع · التاريخ)" },
          { key: "cats", type: "cats", label: "التصنيف" },
          photo("صورة الكارت", { hint: "الكارت بياخد نفس أبعاد الصورة، وبتتحط أول صورة في الفولدر", map: { src: "image", alt: "alt", ratio: "ratio" } }),
          { key: "span", type: "select", number: true, label: "عرض الكارت على الشاشات الكبيرة", options: SPANS },
          { key: "badge", type: "text", label: "شارة صغيرة على الكارت (اختياري، مثال: AI-assisted)" },
          { key: "media", type: "list", label: "محتوى الفولدر (صور وفيديوهات بعد صورة الكارت)", addLabel: "إضافة صورة / فيديو", ...mediaItem },
        ] },
    ] }],
  },
  {
    id: "process", title: "From sketch to set", icon: "✏️", desc: "خطوات العمل + سلايدر قبل/بعد", keys: ["process"],
    fields: [{ key: "process", type: "obj", fields: [
      { key: "title", type: "text", label: "العنوان" },
      { key: "intro", type: "multiline", label: "المقدمة" },
      { key: "badge", type: "text", label: "الشارة" },
      { key: "steps", type: "list", label: "الخطوات", addLabel: "إضافة خطوة", itemTitle: (s) => s.caption, blank: () => ({ caption: "", image: "", alt: "", rotate: rot() }), fields: [
        { key: "caption", type: "text", label: "الكابشن" }, photo("الصورة", { map: { src: "image", alt: "alt" } }),
      ] },
      { key: "compare", type: "obj", label: "سلايدر قبل / بعد", fields: [
        { key: "title", type: "text", label: "العنوان" }, { key: "hint", type: "text", label: "التلميح" },
        { key: "before", type: "obj", label: "قبل", fields: [{ key: "label", type: "text", label: "الكلمة" }, photo("الصورة", { map: { src: "image", alt: "alt" } })] },
        { key: "after", type: "obj", label: "بعد", fields: [{ key: "label", type: "text", label: "الكلمة" }, photo("الصورة", { map: { src: "image", alt: "alt" } })] },
      ] },
    ] }],
  },
  {
    id: "practice", title: "Creative Practice", icon: "🎨", desc: "مجالات الشغل", keys: ["practice"],
    fields: [{ key: "practice", type: "obj", fields: [
      { key: "title", type: "text", label: "العنوان" },
      { key: "items", type: "list", label: "المجالات", addLabel: "إضافة مجال", itemTitle: (i) => i.title, blank: () => ({ icon: "set", title: "", text: "" }), fields: [
        { key: "icon", type: "select", label: "الأيقونة", options: ["set", "interior", "fashion", "collage", "digital", "ai"].map((v) => ({ value: v, label: v })) },
        { key: "title", type: "text", label: "العنوان" }, { key: "text", type: "multiline", label: "الوصف" },
      ] },
    ] }],
  },
  {
    id: "moodboards", title: "Mood boards", icon: "🎞️", desc: "البوردات وألوانها", keys: ["moodboards"],
    fields: [{ key: "moodboards", type: "obj", fields: [
      { key: "title", type: "text", label: "العنوان" }, { key: "hint", type: "text", label: "التلميح" },
      { key: "items", type: "list", label: "البوردات", addLabel: "إضافة بورد", itemTitle: (m) => m.title, blank: () => ({ title: "", text: "", image: "", alt: "", colors: ["#f3ead9", "#e3d5bb", "#9ccfc4", "#d8d3c8", "#151515"], rotate: rot() }), fields: [
        { key: "title", type: "text", label: "الاسم" }, { key: "text", type: "text", label: "الوصف" },
        photo("الصورة", { hint: "بتتقص لتناسب الكارت (قريبة من مربع)", map: { src: "image", alt: "alt" } }),
        { key: "colors", type: "colors", label: "الألوان الخمسة" },
      ] },
    ] }],
  },
  {
    id: "collage", title: "Cut. Paste. Repeat.", icon: "✂️", desc: "الكولاج والرسم الرقمي", keys: ["collage"],
    fields: [{ key: "collage", type: "obj", fields: [
      { key: "title", type: "text", label: "العنوان" }, { key: "subtitle", type: "text", label: "العنوان الفرعي" },
      gallery("الصور", [], {}),
    ] }],
  },
  {
    id: "ai", title: "Experiments with AI", icon: "🤖", desc: "تجارب الـ AI", keys: ["ai"],
    fields: [{ key: "ai", type: "obj", fields: [
      { key: "title", type: "text", label: "العنوان" },
      { key: "note", type: "multiline", label: "سطر أو اتنين عن استخدام الـ AI", hint: "النص الحالي مجرد placeholder" },
      gallery("الصور", [{ key: "caption", type: "text", label: "الكابشن" }], { caption: "AI-assisted, art-directed by Nourhan" }),
    ] }],
  },
  {
    id: "about", title: "About", icon: "👤", desc: "الاقتباس، الـ Timeline، الكورسات والمهارات", keys: ["about"],
    fields: [{ key: "about", type: "obj", fields: [
      { key: "title", type: "text", label: "العنوان" },
      { key: "quote", type: "multiline", tall: true, label: "الاقتباس" },
      { key: "studio", type: "obj", label: "صورة الاستوديو", fields: [photo("الصورة", { map: { src: "image", alt: "alt" } }), { key: "caption", type: "text", label: "الكابشن" }] },
      keyedPhoto("portrait", "صورتها الملونة", { hint: "بتتعمل من صورة الـ Hero لو سبتها زي ما هي", map: { src: "src", alt: "alt" } }),
      { key: "timeline", type: "obj", label: "Timeline + Credits", fields: [
        { key: "label", type: "text", label: "العنوان" },
        { key: "items", type: "list", label: "الأحداث الظاهرة", addLabel: "إضافة حدث", itemTitle: (e) => `${e.date} — ${e.text?.slice(0, 30)}`, blank: () => ({ date: "", text: "" }), fields: [{ key: "date", type: "text", label: "التاريخ" }, { key: "text", type: "multiline", label: "الوصف" }] },
        { key: "moreLabel", type: "text", label: "نص زر «المزيد»" },
        { key: "more", type: "list", label: "باقي الأحداث (تظهر بعد الضغط على المزيد)", addLabel: "إضافة حدث", itemTitle: (e) => `${e.date} — ${e.text?.slice(0, 30)}`, blank: () => ({ date: "", text: "" }), fields: [{ key: "date", type: "text", label: "التاريخ" }, { key: "text", type: "multiline", label: "الوصف" }] },
      ] },
      { key: "courses", type: "obj", label: "الكورسات", fields: [{ key: "title", type: "text", label: "العنوان" }, { key: "items", type: "strlist", label: "الكورسات (واحد في كل سطر)" }] },
      { key: "skills", type: "obj", label: "المهارات", fields: [
        { key: "title", type: "text", label: "العنوان" },
        { key: "items", type: "list", label: "المهارات", addLabel: "إضافة مهارة", itemTitle: (s) => s.label, blank: () => ({ label: "", color: "white" }), fields: [{ key: "label", type: "text", label: "المهارة" }, { key: "color", type: "select", label: "اللون", options: COLORS }] },
      ] },
    ] }],
  },
  {
    id: "walls", title: "Walls for kids", icon: "🧱", desc: "رسم الحيطان التطوعي", keys: ["walls"],
    fields: [{ key: "walls", type: "obj", fields: [
      { key: "title", type: "text", label: "العنوان" }, { key: "text", type: "multiline", tall: true, label: "الوصف" },
      gallery("الصور", [{ key: "caption", type: "text", label: "الكابشن" }], { caption: "" }),
    ] }],
  },
  {
    id: "shows", title: "Shows", icon: "🎟️", desc: "المعارض، المسابقات والعملاء", keys: ["shows"],
    fields: [{ key: "shows", type: "obj", fields: [
      { key: "title", type: "text", label: "العنوان" }, { key: "subtitle", type: "text", label: "العنوان الفرعي" },
      { key: "tickets", type: "list", label: "المعارض", addLabel: "إضافة معرض", itemTitle: (t) => `${t.year} — ${t.title}`, blank: () => ({ year: "", title: "", place: "" }), fields: [
        { key: "year", type: "text", label: "السنة" }, { key: "title", type: "text", label: "اسم المعرض" }, { key: "place", type: "text", label: "المكان" },
        { key: "rtl", type: "bool", label: "النص عربي (يتكتب من اليمين)" },
      ] },
      { key: "group", type: "obj", label: "الجروب الفني", fields: [
        { key: "before", type: "text", label: "قبل الاسم" }, { key: "arabic", type: "text", label: "الاسم", dir: "rtl" }, { key: "after", type: "multiline", label: "بعد الاسم" },
      ] },
      { key: "competitions", type: "obj", label: "المسابقات", fields: [{ key: "title", type: "text", label: "العنوان" }, { key: "items", type: "strlist", label: "المسابقات (واحدة في كل سطر)" }] },
      { key: "clients", type: "obj", label: "العملاء", fields: [{ key: "label", type: "text", label: "العنوان" }, { key: "items", type: "strlist", label: "العملاء (واحد في كل سطر)" }] },
    ] }],
  },
  {
    id: "contact", title: "التواصل", icon: "✉️", desc: "الإيميل، الروابط ونموذج التواصل", keys: ["contact"],
    fields: [{ key: "contact", type: "obj", fields: [
      { key: "title", type: "text", label: "العنوان" }, { key: "subtitle", type: "text", label: "العنوان الفرعي" },
      { key: "email", type: "text", label: "الإيميل" },
      { key: "links", type: "list", label: "الروابط (واتساب / سوشيال)", addLabel: "إضافة رابط", itemTitle: (l) => l.label, blank: () => ({ label: "", href: "", variant: "light" }), fields: [
        { key: "label", type: "text", label: "النص" },
        { key: "number", type: "text", label: "رقم الواتساب بالصيغة الدولية بدون + (مثال: 201001234567)", hint: "لو فاضي الزرار مش بيظهر", when: (l) => l.kind === "whatsapp" },
        { key: "href", type: "text", label: "الرابط", when: (l) => l.kind !== "whatsapp" },
        { key: "variant", type: "select", label: "الشكل", options: VARIANTS },
      ] },
      { key: "form", type: "obj", label: "نموذج التواصل", fields: [
        { key: "action", type: "text", label: "إيميل احتياطي (لو رقم الواتساب فاضي)", hint: "بالشكل mailto:name@gmail.com" },
        { key: "nameLabel", type: "text", label: "عنوان حقل الاسم" }, { key: "namePlaceholder", type: "text", label: "مثال حقل الاسم" },
        { key: "emailLabel", type: "text", label: "عنوان حقل الإيميل" }, { key: "emailPlaceholder", type: "text", label: "مثال حقل الإيميل" },
        { key: "messageLabel", type: "text", label: "عنوان حقل الرسالة" }, { key: "messagePlaceholder", type: "text", label: "مثال حقل الرسالة" },
        { key: "messageTemplate", type: "multiline", tall: true, label: "قالب رسالة الواتساب", hint: "استخدم {name} {email} {project} {message}" },
        { key: "projectLabel", type: "text", label: "عنوان الاختيار" }, { key: "projectOptions", type: "strlist", label: "الاختيارات (واحد في كل سطر)" },
        { key: "submitLabel", type: "text", label: "نص زر الإرسال" },
      ] },
    ] }],
  },
];
