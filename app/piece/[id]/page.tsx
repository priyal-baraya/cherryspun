import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PieceDetail } from "@/components/PieceDetail";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { goesWith } from "@/lib/pairing";
import { PIECES } from "@/lib/pieces";

type Props = { params: Promise<{ id: string }> };

const find = async (params: Props["params"]) => {
  const { id } = await params;
  return PIECES.find((p) => p.id === id);
};

// Every piece is built ahead of time. Only an unknown address waits, so it can return a real 404.
export const instant = false;

export const generateStaticParams = () => PIECES.map(({ id }) => ({ id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await find(params))?.name };
}

export default async function PiecePage({ params }: Props) {
  const piece = await find(params);
  if (!piece) notFound();
  return (
    <>
      <SiteHeader />
      <PieceDetail piece={piece} pairs={goesWith(piece, PIECES)} />
      <SiteFooter />
    </>
  );
}
