"use client";

import { useSyncExternalStore } from "react";
import { parseBody, SIZES, type Fit } from "./fit";
import type { Query } from "./search";
import type { Size } from "./types";

/** What the shopper typed in the size sheet, kept so they can edit it later. */
export type FitForm = {
  mode: "size" | "body";
  top: Size | null;
  bottom: Size | null;
  unit: "in" | "cm";
  measurements: [bust: string, waist: string, hips: string];
};

export const EMPTY_FORM: FitForm = { mode: "size", top: null, bottom: null, unit: "in", measurements: ["", "", ""] };

export function toFit(form: FitForm): Fit | null {
  if (form.mode === "size") return form.top || form.bottom ? { mode: "size", top: form.top, bottom: form.bottom } : null;
  const body = parseBody(form.measurements, form.unit);
  return body && { mode: "body", body };
}

type State = {
  picks: string[];
  form: FitForm;
  /** The search a piece was opened from, so its page can link back. Not saved. */
  lastSearch: Query | null;
};

const EMPTY: State = { picks: [], form: EMPTY_FORM, lastSearch: null };
const KEY = "shopper-v1";

/** Reads saved picks and size, ignoring anything that isn't in the right shape. */
export function parseSaved(text: string | null): State {
  try {
    const { picks, form } = JSON.parse(text ?? "{}") ?? {};
    const size = (value: unknown) => SIZES.find((s) => s === value) ?? null;
    return {
      ...EMPTY,
      picks: Array.isArray(picks) ? picks.filter((id) => typeof id === "string") : [],
      form: {
        mode: form?.mode === "body" ? "body" : "size",
        top: size(form?.top),
        bottom: size(form?.bottom),
        unit: form?.unit === "cm" ? "cm" : "in",
        measurements: [0, 1, 2].map((i) => String(form?.measurements?.[i] ?? "")) as FitForm["measurements"],
      },
    };
  } catch {
    return EMPTY;
  }
}

// Picks and size are kept in this browser only. Nothing is sent to us.
let state: State | null = null;
const listeners = new Set<() => void>();

function load(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; // Storage is blocked, so this visit just won't be remembered.
  }
}

const read = () => (state ??= parseSaved(load()));

function update(change: Partial<State>) {
  state = { ...read(), ...change };
  try {
    localStorage.setItem(KEY, JSON.stringify({ picks: state.picks, form: state.form }));
  } catch {
    // Same as above: everything still works until the page is closed.
  }
  listeners.forEach((tell) => tell());
}

function subscribe(tell: () => void) {
  const fromAnotherTab = (e: StorageEvent) => {
    if (e.key !== KEY) return;
    state = { ...parseSaved(e.newValue), lastSearch: read().lastSearch };
    tell();
  };
  listeners.add(tell);
  window.addEventListener("storage", fromAnotherTab);
  return () => {
    listeners.delete(tell);
    window.removeEventListener("storage", fromAnotherTab);
  };
}

const togglePick = (id: string) => {
  const { picks } = read();
  update({ picks: picks.includes(id) ? picks.filter((x) => x !== id) : [...picks, id] });
};
const addPicks = (ids: string[]) => update({ picks: [...new Set([...read().picks, ...ids])] });
const saveForm = (form: FitForm) => update({ form });
const rememberSearch = (lastSearch: Query) => update({ lastSearch });

export function useShopper() {
  const current = useSyncExternalStore(subscribe, read, () => EMPTY);
  return { ...current, fit: toFit(current.form), togglePick, addPicks, saveForm, rememberSearch };
}
