"use client";

import Form from "next/form";
import { useRef, useState } from "react";
import { VIBE_MAX_LENGTH, type Query } from "@/lib/search";
import { PROMISE } from "@/lib/site";
import { PriceSelect } from "./PriceSelect";
import { ViscoseToggle } from "./ViscoseToggle";

export function VibeForm({ initial }: { initial: Query }) {
  const [vibe, setVibe] = useState(initial.vibe);
  const [asked, setAsked] = useState(false);
  const field = useRef<HTMLTextAreaElement>(null);
  const ready = vibe.trim().length > 1;
  const missing = asked && !ready;

  function askForVibe(e: React.SyntheticEvent) {
    e.preventDefault();
    setAsked(true);
    field.current?.focus();
  }

  return (
    <Form
      action="/feed"
      className="vibe-form"
      onSubmit={(e) => {
        if (!ready) askForVibe(e);
      }}
    >
      <div className="ask">
        <h1>{PROMISE}</h1>
        <div className="ask-field">
          <label htmlFor="vibe">What&apos;s the mood?</label>
          <textarea
            ref={field}
            id="vibe"
            name="vibe"
            rows={2}
            required
            onInvalid={askForVibe}
            maxLength={VIBE_MAX_LENGTH}
            placeholder="A film, a place, a song"
            value={vibe}
            aria-invalid={missing}
            aria-describedby="vibe-error"
            onChange={(e) => setVibe(e.target.value.replace(/\n/g, " "))}
            onKeyDown={(e) => {
              if (e.key !== "Enter" || e.nativeEvent.isComposing) return;
              e.preventDefault();
              e.currentTarget.form?.requestSubmit();
            }}
          />
        </div>
        <p id="vibe-error" className="ask-error" role="alert">{missing && "Type a mood first, like “beach holiday”."}</p>
      </div>

      <div className="options">
        <div className="home-filters">
          <PriceSelect initial={initial} />
        </div>
        <ViscoseToggle initial={initial} />
        <button type="submit" className="button primary find">Find pieces</button>
      </div>
    </Form>
  );
}
