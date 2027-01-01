import { expect, it } from "vitest";
import { EMPTY_FORM, parseSaved, toFit } from "./shopper";

it("restores saved picks and measurements", () => {
  const form = { ...EMPTY_FORM, mode: "body", measurements: ["36", "30", "39"] };
  const saved = parseSaved(JSON.stringify({ picks: ["a", "b"], form }));
  expect(saved.picks).toEqual(["a", "b"]);
  expect(toFit(saved.form)).toMatchObject({ mode: "body" });
});

it.each([null, "", "not json", "null", "[]", '{"picks":5,"form":"x"}', '{"picks":[1,null],"form":{"top":"XXXL","measurements":7}}'])(
  "starts empty when the saved data is %s",
  (text) => expect(parseSaved(text)).toMatchObject({ picks: [], form: EMPTY_FORM }),
);
