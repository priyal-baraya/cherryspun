import type { Metadata, Viewport } from "next";
import { Newsreader } from "next/font/google";
import { PROMISE, SITE_NAME } from "@/lib/site";
import "./globals.css";

// latin-ext carries the ₹ sign.
const newsreader = Newsreader({ subsets: ["latin", "latin-ext"], axes: ["opsz"], variable: "--font-newsreader" });

export const metadata: Metadata = {
  title: { default: SITE_NAME, template: `%s | ${SITE_NAME}` },
  description: PROMISE,
  // Keep search engines away while the pieces are samples.
  robots: { index: false },
};

export const viewport: Viewport = { themeColor: "#45102E" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={newsreader.variable}>
      <body>
        <a href="#main" className="skip-link">Skip to the main part</a>
        {children}
      </body>
    </html>
  );
}
