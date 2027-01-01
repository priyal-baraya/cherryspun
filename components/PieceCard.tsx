import Link from "next/link";
import { BRANDS } from "@/lib/brands";
import { fibreLabel } from "@/lib/fibre";
import { sizeFor, sizeRange, type Fit } from "@/lib/fit";
import { rupees } from "@/lib/format";
import type { Piece } from "@/lib/types";
import { Icon } from "./icons";
import { PieceArt } from "./PieceArt";

function sizeText(piece: Piece, fit: Fit | null): string {
  if (piece.type === "extra") return "one size";
  const size = sizeFor(piece, fit);
  return size ? `your size: ${size}` : sizeRange(piece);
}

type Props = { piece: Piece; fit: Fit | null; picked: boolean; onToggle: () => void; onOpen?: () => void };

export function PieceCard({ piece, fit, picked, onToggle, onOpen }: Props) {
  return (
    <article className="card">
      <PieceArt piece={piece} />
      <h3 className="card-title">
        <Link href={`/piece/${piece.id}`} onClick={onOpen}>{piece.name}</Link>
      </h3>
      <p>{rupees(piece.price)}</p>
      <p className="small card-facts">{fibreLabel(piece)}</p>
      <p className="small">
        {BRANDS[piece.brand].name}, <strong>{sizeText(piece, fit)}</strong>
      </p>
      <button type="button" className="pick" aria-pressed={picked} aria-label={`${piece.name} in your look`} onClick={onToggle}>
        <Icon name={picked ? "check" : "plus"} />
      </button>
    </article>
  );
}
