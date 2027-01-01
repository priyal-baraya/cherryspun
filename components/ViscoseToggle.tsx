"use client";

import { useState } from "react";
import { flushSync } from "react-dom";
import type { Query } from "@/lib/search";

type Props = {
  initial: Query;
  /** Ties the tick box to a form elsewhere on the page. */
  form?: string;
  onChange?: React.ChangeEventHandler<HTMLInputElement>;
};

/** On unless the shopper turns it off. */
export function ViscoseToggle({ initial, form, onChange }: Props) {
  const [on, setOn] = useState(initial.viscose === "yes");
  return (
    <label className="viscose">
      {/* An unticked box sends nothing, which would read as the default. This always sends the answer. */}
      <input type="hidden" name="viscose" form={form} value={on ? "yes" : "no"} />
      <input
        type="checkbox"
        form={form}
        checked={on}
        onChange={(e) => {
          // Update the hidden answer before the form is sent.
          flushSync(() => setOn(e.target.checked));
          onChange?.(e);
        }}
      />
      Include viscose, modal and lyocell
    </label>
  );
}
