"use client";

import { useEffect, useRef, useState } from "react";
import { convert, SIZES } from "@/lib/fit";
import { EMPTY_FORM, toFit, useShopper, type FitForm } from "@/lib/shopper";
import { Icon } from "./icons";

const MEASUREMENTS = [
  { label: "Bust", help: "Around the fullest part" },
  { label: "Waist", help: "Around the narrowest part" },
  { label: "Hips", help: "Around the widest part" },
];

export function FitDialog({ onClose }: { onClose: () => void }) {
  const shopper = useShopper();
  const [form, setForm] = useState(shopper.form);
  const ref = useRef<HTMLDialogElement>(null);
  const fit = toFit(form);
  const change = (part: Partial<FitForm>) => setForm((f) => ({ ...f, ...part }));

  useEffect(() => ref.current?.showModal(), []);

  const finish = (nextForm: FitForm) => {
    shopper.saveForm(nextForm);
    ref.current?.close();
  };

  const allTyped = form.measurements.every((m) => m !== "");
  const range = form.unit === "cm" ? "61 and 152 cm" : "24 and 60 in";

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-labelledby="fit-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
    >
      <form
        className="sheet-body"
        onSubmit={(e) => {
          e.preventDefault();
          if (fit) finish(form);
        }}
      >
        <div className="row">
          <h2 id="fit-title" className="title">Find your fit</h2>
          <button type="button" className="icon-button" aria-label="Close" onClick={() => ref.current?.close()}>
            <Icon name="close" size={24} />
          </button>
        </div>

        <div className="switch">
          <button type="button" className="choice" aria-pressed={form.mode === "size"} onClick={() => change({ mode: "size" })}>
            I know my size
          </button>
          <button type="button" className="choice" aria-pressed={form.mode === "body"} onClick={() => change({ mode: "body" })}>
            Use measurements
          </button>
        </div>

        {form.mode === "size" ? (
          (["top", "bottom"] as const).map((half) => (
            <fieldset key={half}>
              <legend>{half === "top" ? "Tops and dresses" : "Bottoms"}</legend>
              <div className="sizes">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    type="button"
                    className="choice"
                    aria-pressed={form[half] === size}
                    onClick={() => change({ [half]: form[half] === size ? null : size })}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </fieldset>
          ))
        ) : (
          <>
            {MEASUREMENTS.map(({ label, help }, i) => (
              <label key={label} className="row">
                <span>
                  <span className="strong">{label}</span>
                  <span className="small block">{help}</span>
                </span>
                <span className="measure">
                  <input
                    inputMode="decimal"
                    autoComplete="off"
                    maxLength={6}
                    value={form.measurements[i]}
                    onChange={(e) => {
                      const next = [...form.measurements] as FitForm["measurements"];
                      next[i] = e.target.value.replace(/[^0-9.]/g, "");
                      change({ measurements: next });
                    }}
                  />
                  <span>{form.unit}</span>
                </span>
              </label>
            ))}
            <div className="row">
              <p className="small" role="status">
                {allTyped && !fit ? `Check your numbers: each should be between ${range}.` : "We compare these with each brand's size chart. They stay on this device."}
              </p>
              <button
                type="button"
                className="link"
                onClick={() => {
                  const unit = form.unit === "in" ? "cm" : "in";
                  change({ unit, measurements: form.measurements.map((m) => convert(m, unit)) as FitForm["measurements"] });
                }}
              >
                {form.unit === "in" ? "Use cm" : "Use inches"}
              </button>
            </div>
          </>
        )}

        <div className="sheet-actions">
          <button type="button" className="button outline" onClick={() => finish(EMPTY_FORM)}>Clear</button>
          <button type="submit" className="button primary" disabled={!fit}>
            {fit ? "Show pieces that fit" : form.mode === "size" ? "Pick a size" : "Enter all three"}
          </button>
        </div>
      </form>
    </dialog>
  );
}
