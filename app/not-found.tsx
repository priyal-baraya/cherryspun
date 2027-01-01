import Link from "next/link";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="look">
        <h1 className="title">We can&apos;t find that page</h1>
        <p className="lead">The piece may have been removed, or the link may be wrong.</p>
        <Link href="/" className="button primary">Find pieces</Link>
      </main>
      <SiteFooter />
    </>
  );
}
