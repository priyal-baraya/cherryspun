"use client";

import Link from "next/link";
import { PIECES } from "@/lib/pieces";
import { useShopper } from "@/lib/shopper";

export function LookLink({ current }: { current: boolean }) {
  const { picks } = useShopper();
  const count = PIECES.filter((p) => picks.includes(p.id)).length;
  return <Link href="/look" className="link" aria-current={current ? "page" : undefined}>Your look{count > 0 && ` (${count})`}</Link>;
}
