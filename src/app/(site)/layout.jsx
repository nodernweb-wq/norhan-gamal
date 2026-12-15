import localFont from "next/font/local";
import "./globals.css";
import { getContent } from "@/lib/content-store";

const display = localFont({
  src: "../../fonts/anton-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
  variable: "--f-display",
  fallback: ["Impact", "Arial Narrow", "sans-serif"],
});
const hand = localFont({
  src: "../../fonts/patrick-hand-sc-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
  variable: "--f-hand",
  fallback: ["Comic Sans MS", "cursive"],
});
const mono = localFont({
  src: [
    { path: "../../fonts/space-mono-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../../fonts/space-mono-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  display: "swap",
  variable: "--f-mono",
  fallback: ["ui-monospace", "Menlo", "monospace"],
});

export async function generateMetadata() {
  const { site } = await getContent();
  return {
  metadataBase: new URL(site.url),
  title: { default: site.seo.title, template: `%s | ${site.name}` },
  description: site.seo.description,
  keywords: site.seo.keywords,
  applicationName: `${site.name} Portfolio`,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  category: "portfolio",
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "profile",
    url: "/",
    siteName: `${site.name} Portfolio`,
    title: site.seo.title,
    description: site.seo.description,
    locale: site.locale,
    firstName: "Nourhan",
    lastName: "Gamal",
    images: [{ url: site.seo.ogImage, width: 1200, height: 630, alt: `${site.name} (${site.arabicName}) portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: [site.seo.ogImage],
    ...(site.seo.twitterHandle ? { creator: site.seo.twitterHandle, site: site.seo.twitterHandle } : {}),
  },
  // أيقونة مؤقتة فاضية (تمنع 404). ضع icon.png في src/app/ لما تجهز الأيقونة وامسح السطر ده
  icons: { icon: "data:," },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  };
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f2e9db",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${hand.variable} ${mono.variable}`}>
      <body>
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:border-2 focus:border-ink focus:bg-lime focus:px-4 focus:py-2 focus:font-bold"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
