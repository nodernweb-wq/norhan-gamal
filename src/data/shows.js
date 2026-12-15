// ─────────────────────────────────────────────────────────────
// سكشن Shows (معارض + مسابقات + عملاء)
// ─────────────────────────────────────────────────────────────

const shows = {
  id: "shows",
  title: "Shows",
  subtitle: "Exhibitions + Community",
  tickets: [
    { year: "2013", title: '"Roh El-Elhayah"', place: "Prince Taz Palace" },
    { year: "2016", title: "Modern Art Exhibition", place: "Group show" },
    { year: "2018", title: '"انطلاقة"', place: "Faculty of Fine Arts", rtl: true },
    { year: "2019", title: '"سفينة آدم"', place: "Picasso East Art Gallery", rtl: true },
    { year: "2021", title: '"الشجرة"', place: "Azad Art Gallery", rtl: true },
  ],
  group: {
    before: "Member of the art group",
    arabic: "اللقطة الواحدة",
    after: "since 2018. Artists from across Egypt who draw and paint around Cairo every Friday.",
  },
  competitions: {
    title: "Competitions",
    items: [
      "Oil painting competition, Ministry of Higher Education (2015)",
      "Ibdaa competition, Sharkah Cultural Award for young universities and higher institutes, 4th season (2016)",
    ],
  },
  clients: {
    label: "Worked with:",
    items: [
      "CASIO Middle East",
      "Ahl Masr Foundation",
      "Cottoncandy",
      "Oulabitex",
      "Massrawy",
      "5 of Dreem Cake",
      "Motiko Design Studio",
      "Abdrabbohs + Partners",
      "Inspiration",
      "TON magazine",
    ],
  },
};

export default shows;
