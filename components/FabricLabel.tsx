import { fibreLabel } from "@/lib/fibre";
import type { Piece } from "@/lib/types";

export function FabricLabel({ piece }: { piece: Piece }) {
  return <p className="fabric-label">{fibreLabel(piece)}</p>;
}
