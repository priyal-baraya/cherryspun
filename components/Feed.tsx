"use client";

import Link from "next/link";
import { useState } from "react";
import { fits } from "@/lib/fit";
import { rupees } from "@/lib/format";
import { missingTypes } from "@/lib/pairing";
import { PIECES } from "@/lib/pieces";
import { VIBE_MAX_LENGTH, type Query, type SearchResult } from "@/lib/search";
import { useShopper } from "@/lib/shopper";
import { MOODS } from "@/lib/vibe";
import { FitDialog } from "./FitDialog";
import { Icon } from "./icons";
import { PieceArt } from "./PieceArt";
import { PieceCard } from "./PieceCard";
import { PriceSelect } from "./PriceSelect";
import { SEARCH_FORM_ID, SiteHeader } from "./SiteHeader";
import { ViscoseToggle } from "./ViscoseToggle";

const TABS = [
  { value: "all", label: "All" },
  { value: "dress", label: "Dresses" },
  { value: "top", label: "Tops" },
  { value: "bottom", label: "Bottoms" },
  { value: "extra", label: "Extras" },
] as const;

/** Adds a feeling to a vibe, trimming the vibe if both wouldn't fit. */
const withMood = (vibe: string, mood: string) => `${vibe.slice(0, VIBE_MAX_LENGTH - mood.length - 2).trim()}, ${mood}`;

export function Feed({ query, result }: { query: Query; result: SearchResult }) {
  const { picks, togglePick, fit, rememberSearch } = useShopper();
  const [view, setView] = useState<(typeof TABS)[number]["value"] | "pair">("all");
  const [fitOpen, setFitOpen] = useState(false);

  // Picks can come from an earlier vibe, so look them up in the full catalogue.
  const picked = PIECES.filter((p) => picks.includes(p.id));
  const missing = missingTypes(picked.map((p) => p.type));
  const complete = missing.length === 0;
  const pairing = view === "pair" && picked.length > 0 && !complete;
  const tab = view === "pair" && !pairing ? "all" : view;

  const wanted = result.pieces.filter((p) => (pairing ? missing.includes(p.type) : tab === "all" || p.type === tab));
  const shown = wanted.filter((p) => fits(p, fit));
  const hidden = wanted.length - shown.length;

  const notes: string[] = [];
  if (pairing) notes.push("Pieces that go with your picks.");
  else if (picked.length === 0 && result.understood) notes.push("Tap + on pieces you like to build an outfit.");
  if (wanted.length === 0) notes.push("Nothing matches yet. Try a higher price or a different mood.");
  else if (shown.length === 0) notes.push("Nothing here in your size yet.");
  else if (hidden > 0) notes.push(`${hidden} ${hidden === 1 ? "piece" : "pieces"} hidden, not available in your size.`);

  const priceText = query.price === "any" ? "Any price" : `Up to ${rupees(Number(query.price))} each`;
  const fitText = !fit
    ? "Show only what fits me"
    : fit.mode === "body"
      ? "Matched to my measurements"
      : [fit.top && `Tops ${fit.top}`, fit.bottom && `Bottoms ${fit.bottom}`].filter(Boolean).join(", ");

  // The best match gets a wide photo when there are enough pieces to sit beside it.
  const lead = tab === "all" && shown.length >= 3;

  return (
    <div className="feed">
      <SiteHeader query={query} />
      <main id="main">
        <h1 className="title">{query.vibe}</h1>
        {result.understood ? (
          <p className="reading">We read this as {result.reading}.</p>
        ) : (
          <div className="reading">
            <p>We don&apos;t know this mood yet, so here&apos;s everything in your range. Which feeling is closest?</p>
            <div className="moods">
              {MOODS.map((mood) => (
                <Link key={mood} href={{ pathname: "/feed", query: { ...query, vibe: withMood(query.vibe, mood) } }} className="choice">{mood}</Link>
              ))}
            </div>
          </div>
        )}
        <div className="row feed-summary">
          <p className="small">{priceText}</p>
          <Link href={{ pathname: "/", query }} className="link small" aria-label="Change mood or price">Change</Link>
        </div>

        <div className="toolbar">
          <div className="tabs" role="group" aria-label="Type of piece">
            {TABS.map(({ value, label }) => (
              <button key={value} type="button" aria-pressed={tab === value} onClick={() => setView(value)}>{label}</button>
            ))}
          </div>
          <div className="toolbar-filters">
            <PriceSelect initial={query} form={SEARCH_FORM_ID} onChange={(e) => e.currentTarget.form?.requestSubmit()} />
          </div>
          <button type="button" className="fit-button" aria-haspopup="dialog" onClick={() => setFitOpen(true)}>
            <span><Icon name="ruler" /> {fitText}</span>
            <span className="underline">{fit ? "Edit" : "Add size"}</span>
          </button>
        </div>
        <ViscoseToggle initial={query} form={SEARCH_FORM_ID} onChange={(e) => e.currentTarget.form?.requestSubmit()} />

        <p className="note" role="status">{notes.join(" ")}</p>
        <h2 className="visually-hidden">Pieces</h2>
        <div className={lead ? "grid with-lead" : "grid"}>
          {shown.map((piece) => (
            <PieceCard
              key={piece.id}
              piece={piece}
              fit={fit}
              picked={picks.includes(piece.id)}
              onToggle={() => togglePick(piece.id)}
              onOpen={() => rememberSearch(query)}
            />
          ))}
        </div>
      </main>

      <aside className="look-bar" aria-label="Your look" data-empty={picked.length === 0}>
        <div className="look-thumbs">
          {picked.map((p) => <PieceArt key={p.id} piece={p} />)}
        </div>
        <p aria-live="polite">
          <strong>{rupees(picked.reduce((sum, p) => sum + p.price, 0))}</strong>
          <span className="small block">
            {picked.length} {picked.length === 1 ? "piece" : "pieces"} picked
          </span>
        </p>
        {complete ? (
          <Link href="/look" className="button pale">See your look</Link>
        ) : (
          <button
            type="button"
            className="button pale"
            onClick={() => {
              setView(pairing ? "all" : "pair");
              window.scrollTo({ top: 0 });
            }}
          >
            {pairing ? "Show all pieces" : "Find what goes"}
          </button>
        )}
      </aside>

      {fitOpen && <FitDialog onClose={() => setFitOpen(false)} />}
    </div>
  );
}
