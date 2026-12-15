"use client";

const input =
  "mt-1.5 w-full border-2 border-ink bg-cream px-3 py-3 outline-none transition-[background-color,box-shadow] placeholder:text-ink/40 focus:bg-white focus:shadow-[4px_4px_0_var(--color-pink)]";

// الفورم بيبني رسالة ويفتحها على واتساب (wa.me). من غير backend.
export default function ContactForm({ f, waNumber }) {
  const onSubmit = (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const tpl = f.messageTemplate || "Hello Nourhan,\nName: {name}\nEmail: {email}\nProject: {project}\nMessage: {message}";
    const text = tpl
      .replace("{name}", d.name || "")
      .replace("{email}", d.email || "")
      .replace("{project}", d.project || "")
      .replace("{message}", (d.message || "").trim() || "-");
    const url = waNumber
      ? `https://wa.me/${waNumber}?text=${encodeURIComponent(text)}`
      : `${f.action}?subject=${encodeURIComponent("New message")}&body=${encodeURIComponent(text)}`;
    const w = window.open(url, "_blank", "noopener");
    if (!w) window.location.href = url; // متصفحات السوشيال اللي بتمنع النوافذ
  };

  return (
    <form
      onSubmit={onSubmit}
      className="polaroid reveal-right border-2! p-7! shadow-[8px_8px_0_var(--color-ink)]! sm:!p-9"
      style={{ "--r": "1deg" }}
    >
      <div>
        <label htmlFor="c-name" className="block text-sm font-bold">{f.nameLabel}</label>
        <input id="c-name" name="name" required autoComplete="name" placeholder={f.namePlaceholder} className={input} />
      </div>

      <div className="mt-5">
        <label htmlFor="c-email" className="block text-sm font-bold">{f.emailLabel}</label>
        <input id="c-email" name="email" type="email" required autoComplete="email" inputMode="email" placeholder={f.emailPlaceholder} className={input} />
      </div>

      <fieldset className="mt-5">
        <legend className="text-sm font-bold">{f.projectLabel}</legend>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {f.projectOptions.map((o, i) => (
            <span key={o} className="relative">
              <input type="radio" name="project" id={`p-${o}`} value={o} defaultChecked={i === 0} className="peer sr-only" />
              <label
                htmlFor={`p-${o}`}
                className="block cursor-pointer select-none border-2 border-ink bg-white px-3.5 py-1.5 text-sm font-bold transition-[translate,background-color,color] duration-150 hover:-translate-y-0.5 peer-checked:bg-ink peer-checked:text-cream peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-pink"
              >
                {o}
              </label>
            </span>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <label htmlFor="c-message" className="block text-sm font-bold">{f.messageLabel || "Message"}</label>
        <textarea id="c-message" name="message" rows={4} placeholder={f.messagePlaceholder || ""} className={`${input} resize-y text-base`} />
      </div>

      <button type="submit" className="btn btn-dark mt-7 cursor-pointer">
        {f.submitLabel}
      </button>
    </form>
  );
}
