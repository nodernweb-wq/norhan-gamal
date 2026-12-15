export default function Footer({ text }) {
  return (
    <footer className="border-t-2 border-ink bg-cream">
      <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm sm:px-8 lg:px-10">
        <p>
          © {new Date().getFullYear()} {text}
        </p>
        <a href="#top" className="group font-bold">
          Back to top <span aria-hidden="true" className="inline-block transition-transform group-hover:-translate-y-1">↑</span>
        </a>
      </div>
    </footer>
  );
}
