import { fibreLabel } from "@/lib/fibre";
import type { Piece } from "@/lib/types";

// General facts about each fibre. Washing always follows the brand's own label.
const FEEL: Record<string, string> = {
  linen: "Creases easily and softens with washing.",
  cotton: "Soft, breathable and easy to wear every day.",
  silk: "Smooth and light, and needs gentle washing.",
  wool: "Warm, and best washed gently in cool water.",
  hemp: "Sturdy at first, and softens with wear.",
};

export function FabricLabel({ piece }: { piece: Piece }) {
  const main = piece.fibres?.toSorted((a, b) => b.percent - a.percent)[0];
  const feel = main && FEEL[main.name];
  return (
    <div className="fabric-label">
      <strong className="fibres">{fibreLabel(piece)}</strong>
      <span className="small">{feel ? `${feel} ` : ""}Fabric details come from the brand&apos;s label.</span>
    </div>
  );
}
