// ─────────────────────────────────────────────────────────────
// سكشن Contact
// ─────────────────────────────────────────────────────────────

const contact = {
  id: "contact",
  title: "Got a set, a space or a story?",
  subtitle: "Let's talk.",
  email: "nourhangamal133@gmail.com",
  links: [
    // اكتب رقم الواتساب بالصيغة الدولية بدون + (مثال: 201001234567) عشان الزرار يظهر
    { label: "WhatsApp", kind: "whatsapp", number: "", variant: "dark" },
    { label: "Instagram @nourhan.gamaal", href: "https://www.instagram.com/nourhan.gamaal", variant: "light" },
    { label: "Behance @nourhangamal7", href: "https://www.behance.net/nourhangamal7", variant: "light" },
  ],
  form: {
    // الفورم بيفتح تطبيق الإيميل (mailto). لما تربط لوحة التحكم/API غيّر action هنا.
    action: "mailto:nourhangamal133@gmail.com",
    method: "post",
    encType: "text/plain",
    nameLabel: "Name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@studio.com",
    projectLabel: "What are you making?",
    projectOptions: ["Set", "Interior", "Fashion", "Collage", "Other"],
    submitLabel: "Send it",
  },
};

export default contact;
