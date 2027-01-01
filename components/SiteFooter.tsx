import Link from "next/link";
import { CONTACT_EMAIL, PROMISE } from "@/lib/site";
import { Logo } from "./icons";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Logo />
        <p>{PROMISE}</p>
      </div>
      <nav aria-label="Footer">
        <Link href="/" className="link">Find clothes</Link>
        <Link href="/for-brands" className="link">For brands</Link>
        {CONTACT_EMAIL && <a href={`mailto:${CONTACT_EMAIL}`} className="link">{CONTACT_EMAIL}</a>}
      </nav>
      <p className="small site-footer-note">
        This site is being tested with sample pieces, so the brands, prices and sizes are made up. Once real brands join,
        we may earn a commission when you buy. That never changes the order of pieces.
        To understand a vibe, we may send the words you type to an AI service. We never send your size or measurements.
      </p>
    </footer>
  );
}
