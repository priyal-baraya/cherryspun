import type { Metadata } from "next";
import { FabricLabel } from "@/components/FabricLabel";
import { PieceArt } from "@/components/PieceArt";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { PIECES } from "@/lib/pieces";
import { CONTACT_EMAIL, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "For brands",
  description: `How Indian womenswear brands can show their natural-fibre pieces on ${SITE_NAME}.`,
};

const NEEDS = [
  ["Photos", "One clear photo of each piece, with your permission to show it"],
  ["Fabric", "The percentage of each fibre, as printed on the label"],
  ["Sizes", "What's in stock, and your size chart"],
  ["Price and link", "The price in rupees, and the page where people buy it"],
];

const TERMS = [
  ["It's free", "There's no fee to be listed while we're testing."],
  ["You keep the customer", "The Buy button opens your own site. We never take the payment."],
  ["You approve it first", "You see your pieces on the page before anyone else does."],
  ["You can leave", "Ask us to change or remove a piece at any time."],
];

export default function ForBrands() {
  const example = PIECES.find((p) => p.id === "cherry-slip-skirt")!;
  const blend = PIECES.find((p) => p.id === "pink-mini-bag")!;
  return (
    <>
      <SiteHeader current="brands" />
      <main id="main" className="brands">
        <section className="brands-top">
          <div className="brands-pitch">
            <h1 className="display">Show your linen, cotton and silk to people looking for it</h1>
            <div>
              <p className="lead">
                {SITE_NAME} helps women in India find clothes by mood, fabric and fit. We&apos;re inviting small womenswear brands to be
                the first ones on it.
              </p>
              {CONTACT_EMAIL ? (
                <a href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Our pieces on ${SITE_NAME}`)}`} className="button primary">Email us about your pieces</a>
              ) : (
                <p className="strong">To join, reply to the message we sent you.</p>
              )}
            </div>
          </div>
          <div className="brands-example">
            <PieceArt piece={example} />
            <FabricLabel piece={example} />
          </div>
        </section>

        <section aria-labelledby="terms-title" className="brands-terms">
          <h2 id="terms-title" className="section-title">How it works for you</h2>
          <dl className="facts">
            {TERMS.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
          </dl>
        </section>

        <section aria-labelledby="needs-title" className="brands-needs">
          <h2 id="needs-title" className="section-title">What we need for each piece</h2>
          <dl className="facts">
            {NEEDS.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}
          </dl>
          <a href="/brand-pieces-template.csv" download className="button outline">Download the spreadsheet</a>
        </section>

        <section aria-labelledby="fabric-title" className="brands-fabric">
          <PieceArt piece={blend} />
          <div>
            <h2 id="fabric-title" className="section-title">You don&apos;t have to be 100% natural</h2>
            <p className="lead">
              We check each piece, not the whole brand. If you also sell polyester, we can still show your cotton, linen, silk, wool and
              hemp. A piece needs at least 60% natural fibre to appear.
            </p>
            <FabricLabel piece={blend} />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
