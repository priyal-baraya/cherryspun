import imported from "../data/imported.json";
import { isAllowed } from "./fibre";
import type { Piece } from "./types";

// Sample pieces for building and testing. Brands, prices, fabrics and stock are
// all made up, and the drawings stand in for brand photos.
const SAMPLES: Piece[] = [
  {
    id: "white-linen-shirt", name: "Linen shirt", brand: "A", type: "top", price: 3200,
    fibres: [{ name: "linen", percent: 100 }], sizes: ["S", "M", "L"],
    tags: ["crisp", "breezy", "white", "romantic"],
    art: { kind: "shirt", main: "#FFFFFF", shade: "#D5D3D0", detail: "#2B161F" },
  },
  {
    id: "sky-poplin-shirt", name: "Poplin shirt", brand: "C", type: "top", price: 2600,
    fibres: [{ name: "cotton", percent: 100 }], sizes: ["S", "M", "L", "XL"],
    tags: ["crisp", "casual", "blue"],
    art: { kind: "shirt", main: "#C9D8E6", shade: "#A3B7CA", detail: "#2B161F" },
  },
  {
    id: "wine-silk-shirt", name: "Silk shirt", brand: "A", type: "top", price: 6800,
    fibres: [{ name: "silk", percent: 100 }], sizes: ["XS", "S", "M", "L"],
    tags: ["evening", "romantic", "moody", "red"],
    art: { kind: "shirt", main: "#74182C", shade: "#530F1E", detail: "#EBD9C3" },
  },
  {
    id: "rust-camp-shirt", name: "Camp shirt", brand: "B", type: "top", price: 2200,
    fibres: [{ name: "cotton", percent: 100 }], sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["retro", "earthy", "brown", "casual"],
    art: { kind: "shirt", main: "#B5683C", shade: "#8F4E2A", detail: "#2B161F" },
  },
  {
    id: "maroon-khadi-waistcoat", name: "Khadi waistcoat", brand: "C", type: "top", price: 2900,
    fibres: [{ name: "cotton", percent: 100 }], sizes: ["S", "M", "L"],
    tags: ["evening", "retro", "moody", "red"],
    art: { kind: "vest", main: "#33141F", shade: "#260D16", detail: "#E8CFA0" },
  },
  {
    id: "olive-linen-waistcoat", name: "Linen waistcoat", brand: "A", type: "top", price: 3400,
    fibres: [{ name: "linen", percent: 100 }], sizes: ["S", "M", "L", "XL"],
    tags: ["earthy", "crisp", "green", "cosy"],
    art: { kind: "vest", main: "#59613F", shade: "#434A2E", detail: "#EFE6CF" },
  },
  {
    id: "gold-silk-waistcoat", name: "Brocade waistcoat", brand: "C", type: "top", price: 7900,
    fibres: [{ name: "silk", percent: 85 }, { name: "polyester", percent: 15 }], sizes: ["S", "M", "L"],
    tags: ["festive", "evening", "playful"],
    art: { kind: "vest", main: "#A8792F", shade: "#845C1F", detail: "#45102E" },
  },
  {
    id: "plum-ribbed-tee", name: "Ribbed tee", brand: "B", type: "top", price: 1100,
    fibres: [{ name: "cotton", percent: 95 }, { name: "elastane", percent: 5 }], sizes: ["XS", "S", "L", "XL"],
    tags: ["y2k", "casual", "red", "romantic"],
    art: { kind: "tee", plain: true, main: "#5E1630", shade: "#2B161F", detail: "#F6E3D3" },
  },
  {
    id: "pink-baby-tee", name: "Baby tee", brand: "B", type: "top", price: 950,
    fibres: [{ name: "cotton", percent: 95 }, { name: "elastane", percent: 5 }], sizes: ["XS", "S", "M", "L"],
    tags: ["y2k", "playful", "pink", "casual"],
    art: { kind: "tee", main: "#F2A9C4", shade: "#7A2C4B", detail: "#FFFFFF" },
  },
  {
    id: "coffee-knit-tee", name: "Knitted tee", brand: "A", type: "top", price: 2400,
    fibres: [{ name: "cotton", percent: 70 }, { name: "acrylic", percent: 30 }], sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["cosy", "brown", "retro"],
    art: { kind: "tee", plain: true, main: "#8A5A3C", shade: "#4A2D1C", detail: "#F0E0C8" },
  },
  {
    id: "oat-wool-tee", name: "Wool knit top", brand: "C", type: "top", price: 4200,
    fibres: [{ name: "wool", percent: 100 }], sizes: ["S", "M", "L"],
    tags: ["cosy", "cream", "crisp"],
    art: { kind: "tee", plain: true, main: "#E6D8BF", shade: "#7D6A4C", detail: "#FFFFFF" },
  },
  {
    id: "indigo-flared-jeans", name: "Flared jeans", brand: "B", type: "bottom", price: 2800,
    fibres: [{ name: "cotton", percent: 98 }, { name: "elastane", percent: 2 }], sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["retro", "y2k", "blue", "casual"],
    art: { kind: "jeans", main: "#2A3148", shade: "#2B161F", detail: "#B79A6B" },
  },
  {
    id: "light-flared-jeans", name: "Light-wash flares", brand: "B", type: "bottom", price: 3100,
    fibres: [{ name: "cotton", percent: 100 }], sizes: ["XS", "S", "M", "L"],
    tags: ["y2k", "playful", "blue", "casual"],
    art: { kind: "jeans", main: "#8FAECB", shade: "#33475E", detail: "#FFFFFF" },
  },
  {
    id: "black-flared-jeans", name: "Black flares", brand: "C", type: "bottom", price: 3900,
    fibres: [{ name: "cotton", percent: 99 }, { name: "elastane", percent: 1 }], sizes: ["S", "M", "L", "XL"],
    tags: ["evening", "moody", "black"],
    art: { kind: "jeans", main: "#1F1B1E", shade: "#0D0A0C", detail: "#8C7B84" },
  },
  {
    id: "cream-pleated-trousers", name: "Pleated trousers", brand: "C", type: "bottom", price: 4450,
    fibres: [{ name: "linen", percent: 100 }], sizes: ["S", "M", "L", "XL"],
    tags: ["crisp", "breezy", "cream", "romantic"],
    art: { kind: "trousers", main: "#F6ECD9", shade: "#D8C8A8", detail: "#2B161F" },
  },
  {
    id: "cocoa-wool-trousers", name: "Wool trousers", brand: "A", type: "bottom", price: 8600,
    fibres: [{ name: "wool", percent: 100 }], sizes: ["XS", "S", "M", "L"],
    tags: ["crisp", "cosy", "brown"],
    art: { kind: "trousers", main: "#5D4433", shade: "#453023", detail: "#E4D3BD" },
  },
  {
    id: "sage-hemp-trousers", name: "Hemp trousers", brand: "A", type: "bottom", price: 3700,
    fibres: [{ name: "hemp", percent: 55 }, { name: "cotton", percent: 45 }], sizes: ["S", "M", "L", "XL"],
    tags: ["earthy", "green", "breezy", "casual"],
    art: { kind: "trousers", main: "#A9B38F", shade: "#8A9571", detail: "#2B161F" },
  },
  {
    id: "chocolate-wrap-skirt", name: "Wrap skirt", brand: "A", type: "bottom", price: 3600,
    fibres: [{ name: "cotton", percent: 100 }], sizes: ["XS", "S", "M", "L"],
    tags: ["cosy", "retro", "brown", "romantic"],
    art: { kind: "skirt", main: "#5A3A2C", shade: "#472C21", detail: "#C9A98C" },
  },
  {
    id: "cherry-slip-skirt", name: "Slip skirt", brand: "C", type: "bottom", price: 4800,
    fibres: [{ name: "silk", percent: 100 }], sizes: ["S", "M", "L"],
    tags: ["evening", "romantic", "red", "moody"],
    art: { kind: "skirt", main: "#8E1F36", shade: "#6B1327", detail: "#F0C9C9" },
  },
  {
    id: "pink-denim-skirt", name: "Pink denim skirt", brand: "B", type: "bottom", price: 2300,
    fibres: [{ name: "cotton", percent: 100 }], sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["y2k", "playful", "pink"],
    art: { kind: "skirt", main: "#EBA3BE", shade: "#D0809F", detail: "#7A2C4B" },
  },
  {
    id: "marigold-festive-skirt", name: "Festive skirt", brand: "C", type: "bottom", price: 5600,
    fibres: [{ name: "cotton", percent: 65 }, { name: "viscose", percent: 35 }], sizes: ["S", "M", "L", "XL"],
    tags: ["festive", "playful"],
    art: { kind: "skirt", main: "#D98A1F", shade: "#B56E12", detail: "#74182C" },
  },
  {
    id: "crochet-bag", name: "Crochet bag", brand: "B", type: "extra", price: 1450,
    fibres: [{ name: "cotton", percent: 100 }], sizes: [],
    tags: ["breezy", "casual", "earthy", "cream"],
    art: { kind: "bag", main: "#DCC7A4", shade: "#8F6F48", detail: "#2B161F" },
  },
  {
    id: "plum-evening-bag", name: "Woven evening bag", brand: "A", type: "extra", price: 2700,
    fibres: [{ name: "cotton", percent: 100 }], sizes: [],
    tags: ["evening", "romantic", "moody", "red"],
    art: { kind: "bag", main: "#6A1B35", shade: "#3F0D1E", detail: "#2B161F" },
  },
  {
    id: "pink-mini-bag", name: "Pink mini bag", brand: "B", type: "extra", price: 1300,
    fibres: [{ name: "cotton", percent: 80 }, { name: "polyester", percent: 20 }], sizes: [],
    tags: ["y2k", "playful", "pink"],
    art: { kind: "bag", main: "#F2A9C4", shade: "#B9587E", detail: "#2B161F" },
  },
  {
    id: "cherry-silk-scarf", name: "Printed scarf", brand: "A", type: "extra", price: 1850,
    fibres: [{ name: "silk", percent: 100 }], sizes: [],
    tags: ["romantic", "evening", "retro", "red"],
    art: { kind: "scarf", main: "#74182C", shade: "#530F1E", detail: "#EBD9C3" },
  },
  {
    id: "forest-wool-scarf", name: "Wool scarf", brand: "C", type: "extra", price: 2250,
    fibres: [{ name: "wool", percent: 100 }], sizes: [],
    tags: ["cosy", "earthy", "green"],
    art: { kind: "scarf", main: "#3F5240", shade: "#2C3B2E", detail: "#E8DFC8" },
  },
  {
    id: "marigold-dupatta-scarf", name: "Chanderi scarf", brand: "C", type: "extra", price: 2100,
    fibres: [{ name: "silk", percent: 60 }, { name: "cotton", percent: 40 }], sizes: [],
    tags: ["festive", "playful", "retro"],
    art: { kind: "scarf", main: "#D98A1F", shade: "#B56E12", detail: "#74182C" },
  },
  {
    id: "mystery-satin-scarf", name: "Satin scarf", brand: "B", type: "extra", price: 700,
    fibres: null, sizes: [],
    tags: ["evening", "y2k", "pink"],
    art: { kind: "scarf", main: "#E7B7C8", shade: "#C98DA3", detail: "#45102E" },
  },
  {
    id: "cocoa-merino-top", name: "Merino knit top", brand: "A", type: "top", price: 3900,
    fibres: [{ name: "wool", percent: 100 }], sizes: ["XS", "S", "M", "L"],
    tags: ["cosy", "brown"],
    art: { kind: "tee", plain: true, main: "#6B4632", shade: "#35211A", detail: "#E9D5BC" },
  },
  {
    // Brand B sells polyester too. Its natural pieces still qualify; this one never does.
    id: "blush-poly-shirt", name: "Satin shirt", brand: "B", type: "top", price: 1700,
    fibres: [{ name: "polyester", percent: 100 }], sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["evening", "romantic", "pink"],
    art: { kind: "shirt", main: "#E7B7C8", shade: "#C98DA3", detail: "#45102E" },
  },
  {
    id: "toffee-cord-trousers", name: "Corduroy trousers", brand: "B", type: "bottom", price: 3300,
    fibres: [{ name: "cotton", percent: 100 }], sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["cosy", "brown", "retro"],
    art: { kind: "trousers", main: "#9A6A43", shade: "#7B5233", detail: "#2B161F" },
  },
  {
    id: "cherry-slip-dress", name: "Silk slip dress", brand: "A", type: "dress", price: 4900,
    fibres: [{ name: "silk", percent: 100 }], sizes: ["XS", "S", "M", "L"],
    tags: ["evening", "romantic", "moody", "red"],
    art: { kind: "dress", main: "#8A1730", shade: "#650F22", detail: "#F0D9DC" },
  },
  {
    id: "sky-linen-sundress", name: "Linen sundress", brand: "A", type: "dress", price: 3900,
    fibres: [{ name: "linen", percent: 100 }], sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["breezy", "blue", "casual", "romantic"],
    art: { kind: "dress", main: "#AFC6DC", shade: "#8BA7C2", detail: "#FFFFFF" },
  },
  {
    id: "pink-cotton-mini", name: "Halter mini dress", brand: "B", type: "dress", price: 2400,
    fibres: [{ name: "cotton", percent: 97 }, { name: "elastane", percent: 3 }], sizes: ["XS", "S", "M"],
    tags: ["y2k", "playful", "pink"],
    art: { kind: "dress", main: "#F2A9C4", shade: "#D9819F", detail: "#7A2C4B" },
  },
  {
    id: "rust-handloom-midi", name: "Handloom midi dress", brand: "C", type: "dress", price: 3600,
    fibres: [{ name: "cotton", percent: 100 }], sizes: ["S", "M", "L", "XL"],
    tags: ["retro", "earthy", "brown"],
    art: { kind: "dress", main: "#A9572F", shade: "#85421F", detail: "#F3DFC4" },
  },
  {
    id: "oat-knit-dress", name: "Knitted wool dress", brand: "C", type: "dress", price: 4800,
    fibres: [{ name: "wool", percent: 90 }, { name: "nylon", percent: 10 }], sizes: ["S", "M", "L"],
    tags: ["cosy", "cream", "crisp"],
    art: { kind: "dress", main: "#DCCBAE", shade: "#BBA684", detail: "#5E4A30" },
  },
  {
    id: "black-modal-tee", name: "Modal tee", brand: "B", type: "top", price: 1600,
    fibres: [{ name: "modal", percent: 95 }, { name: "elastane", percent: 5 }], sizes: ["XS", "S", "M", "L", "XL"],
    tags: ["casual", "moody", "black", "y2k"],
    art: { kind: "tee", plain: true, main: "#2A2529", shade: "#151215", detail: "#CFA9BC" },
  },
  {
    id: "wine-viscose-dress", name: "Viscose day dress", brand: "C", type: "dress", price: 3200,
    fibres: [{ name: "viscose", percent: 100 }], sizes: ["S", "M", "L", "XL"],
    tags: ["romantic", "retro", "evening", "red"],
    art: { kind: "dress", main: "#7A2238", shade: "#571527", detail: "#EBD3C0" },
  },
  {
    id: "sage-lyocell-trousers", name: "Lyocell trousers", brand: "A", type: "bottom", price: 3700,
    fibres: [{ name: "lyocell", percent: 70 }, { name: "linen", percent: 30 }], sizes: ["XS", "S", "M", "L"],
    tags: ["breezy", "crisp", "green", "casual"],
    art: { kind: "trousers", main: "#8E9C7C", shade: "#717F61", detail: "#2B161F" },
  },
  {
    id: "rose-viscose-scarf", name: "Printed viscose scarf", brand: "C", type: "extra", price: 950,
    fibres: [{ name: "viscose", percent: 100 }], sizes: [],
    tags: ["romantic", "playful", "pink", "festive"],
    art: { kind: "scarf", main: "#D98FA6", shade: "#B96C85", detail: "#FFF3EC" },
  },
];

/** Everything we know about, including samples that break the fabric rule, which the tests use. */
export const ALL_PIECES: Piece[] = [...SAMPLES, ...(imported.pieces as unknown as Piece[])];

/** Every piece on the site. */
export const PIECES: Piece[] = ALL_PIECES.filter(isAllowed);
