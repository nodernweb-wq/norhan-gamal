import localFont from "next/font/local";
import "./admin.css";
import AdminProvider from "@/admin/AdminApp";

const cairo = localFont({
  src: "../../fonts/cairo-arabic-wght-normal.woff2",
  weight: "200 1000",
  display: "swap",
  variable: "--f-ar",
  fallback: ["Tahoma", "Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const metadata = { title: "لوحة التحكم | نورهان جمال", robots: { index: false, follow: false } };
export const viewport = { width: "device-width", initialScale: 1 };

export default function AdminLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" className={cairo.variable}>
      <body>
        <AdminProvider>{children}</AdminProvider>
      </body>
    </html>
  );
}
