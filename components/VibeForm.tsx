"use client";

import Form from "next/form";
import { useState } from "react";
import { VIBE_MAX_LENGTH, type Query } from "@/lib/search";
import { PROMISE } from "@/lib/site";
import { FilterSelects } from "./FilterSelects";

export function VibeForm({ initial }: { initial: Query }) {
  const [vibe, setVibe] = useState(initial.vibe);
  const ready = vibe.trim().length > 1;

  return (
    <Form action="/feed" className="vibe-form">
      <div className="ask">
        <h1>{PROMISE}</h1>
        <div className="ask-field">
          <label htmlFor="vibe">What&apos;s the vibe?</label>
          <textarea
            id="vibe"
            name="vibe"
            rows={2}
            maxLength={VIBE_MAX_LENGTH}
            placeholder="A film, a place, a mood"
            value={vibe}
            onChange={(e) => setVibe(e.target.value.replace(/\n/g, " "))}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
              e.preventDefault();
              if (ready) e.currentTarget.form?.requestSubmit();
            }}
          />
        </div>
      </div>

      <div className="options">
        <div className="home-filters">
          <FilterSelects initial={initial} />
        </div>
        <button type="submit" className="button primary find" disabled={!ready}>Find pieces</button>
      </div>
    </Form>
  );
}
