import imported from "../data/imported.json";
import type { Brand } from "./types";

// Made-up sample brands, each with its own sizing.
const SAMPLES: Record<string, Brand> = {
  A: { name: "Brand A", chart: { XS: [32, 26, 35], S: [34, 28, 37], M: [36, 30, 39], L: [38, 32, 41], XL: [40, 34, 43] } },
  B: { name: "Brand B", chart: { XS: [31, 25, 34], S: [33, 27, 36], M: [35, 29, 38], L: [37, 31, 40], XL: [39, 33, 42] } },
  C: { name: "Brand C", chart: { S: [35, 28, 38], M: [38, 31, 41], L: [41, 34, 44], XL: [44, 37, 47] } },
};

export const BRANDS: Record<string, Brand> = { ...SAMPLES, ...(imported.brands as unknown as Record<string, Brand>) };
