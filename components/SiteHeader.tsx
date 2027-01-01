import Form from "next/form";
import Link from "next/link";
import { VIBE_MAX_LENGTH, type Query } from "@/lib/search";
import { SITE_NAME } from "@/lib/site";
import { Icon, Logo } from "./icons";
import { LookLink } from "./LookLink";

export const SEARCH_FORM_ID = "site-search";

/** Pass a query to show the search box, which larger screens use on the feed. */
export function SiteHeader({ query }: { query?: Query }) {
  return (
    <header className="site-header">
      <Link href="/" className="home-link" aria-label={`${SITE_NAME} home`}><Logo /></Link>
      {query && (
        <Form action="/feed" id={SEARCH_FORM_ID} role="search" className="site-search">
          <input type="text" name="vibe" aria-label="Vibe" required maxLength={VIBE_MAX_LENGTH} defaultValue={query.vibe} autoComplete="off" />
          <button type="submit" className="icon-button" aria-label="Search"><Icon name="search" /></button>
        </Form>
      )}
      <nav aria-label="Main">
        <Link href="/for-brands" className="link wide-only">For brands</Link>
        <LookLink />
      </nav>
    </header>
  );
}
