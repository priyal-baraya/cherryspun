"use client";

import Link from "next/link";
import { useState } from "react";
import { BRANDS } from "@/lib/brands";
import { sizeFor, sizeLimits, SIZES } from "@/lib/fit";
import { rupees } from "@/lib/format";
import { useShopper } from "@/lib/shopper";
import type { Piece, Size } from "@/lib/types";
import { FabricLabel } from "./FabricLabel";
import { FitDialog } from "./FitDialog";
import { Icon } from "./icons";
import { PieceArt } from "./PieceArt";
import { PieceCard } from "./PieceCard";

export function PieceDetail({ piece, pairs }: { piece: Piece; pairs: Piece[] }) {
  const { picks, togglePick, fit, form, lastSearch } = useShopper();
  const [chosen, setChosen] = useState<Size | null>(null);
  const [fitOpen, setFitOpen] = useState(false);

  const { name: brand, chart } = BRANDS[piece.brand];
  const match = sizeFor(piece, fit);
  const size = chosen ?? (match && piece.sizes.includes(match) ? match : null);
  const limits = size && sizeLimits(piece, size, form.unit);
  const inLook = picks.includes(piece.id);

  const advice: string[] = [];
  if (match === null) advice.push(`${brand} doesn't make a size that fits your measurements.`);
  else if (match && !piece.sizes.includes(match)) advice.push(`Your size here is ${match}, which is out of stock.`);
  else if (match && size === match) advice.push(fit?.mode === "body" ? `${match} matches your measurements.` : `${match} is the size you chose.`);
  else if (match) advice.push(`Your size here is ${match}.`);
  if (limits) advice.push(`In this brand, ${size} fits ${limits}.`);
  if (match === undefined && !size) advice.push("Sizes differ between brands. Add yours and we'll check this one.");

  return (
    <main id="main" className="piece">
      <Link href={lastSearch ? { pathname: "/feed", query: lastSearch } : "/"} className="link back">
        <Icon name="back" /> {lastSearch ? lastSearch.vibe : "Find clothes by mood"}
      </Link>

      <div className="piece-top">
        <PieceArt piece={piece} alt={piece.name} sizes="(min-width: 960px) 55vw, 100vw" />
        <div className="piece-info">
          <div>
            <h1 className="title">{piece.name}</h1>
            <p>{brand}</p>
            <p className="price">{rupees(piece.price)}</p>
          </div>

          <FabricLabel piece={piece} />

          {piece.type === "extra" ? (
            <p>One size.</p>
          ) : (
            <section aria-labelledby="size-title">
              <div className="row">
                <h2 id="size-title" className="strong">Your size in {brand}</h2>
                <button type="button" className="link" aria-haspopup="dialog" onClick={() => setFitOpen(true)}>
                  {fit ? "Edit my size" : "Find my size"}
                </button>
              </div>
              <div className="sizes">
                {SIZES.filter((s) => chart[s]).map((s) => (
                  <button key={s} type="button" className="choice" aria-pressed={size === s} disabled={!piece.sizes.includes(s)} onClick={() => setChosen(s)}>
                    {s}
                  </button>
                ))}
              </div>
              <p className="advice" role="status">{advice.join(" ")}</p>
            </section>
          )}

          <div className="buy">
            <button type="button" className="button outline" aria-pressed={inLook} onClick={() => togglePick(piece.id)}>
              {inLook ? "In your look" : "Add to look"}
            </button>
            {piece.url ? (
              <a href={piece.url} target="_blank" rel="sponsored noopener" className="button primary">Buy at {brand}</a>
            ) : (
              <button type="button" className="button primary" disabled>Buy at {brand}</button>
            )}
            <p className="small">
              {piece.url
                ? `Opens ${brand}'s site. We may earn a commission.`
                : "This is a sample piece, so there's no shop to open yet."}
            </p>
          </div>
        </div>
      </div>

      <section aria-labelledby="pairs-title">
        <h2 id="pairs-title" className="section-title">Goes with it</h2>
        <div className="grid">
          {pairs.map((p) => (
            <PieceCard key={p.id} piece={p} fit={fit} picked={picks.includes(p.id)} onToggle={() => togglePick(p.id)} />
          ))}
        </div>
      </section>

      {fitOpen && (
        <FitDialog
          onClose={() => {
            setFitOpen(false);
            setChosen(null);
          }}
        />
      )}
    </main>
  );
}
