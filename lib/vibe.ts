import type { Piece, Tag } from "./types";

export type VibeProfile = Partial<Record<Tag, number>>;

// The word list. Each word or phrase points to the tags it suggests and how
// strongly (1 to 3). It handles vibes it fully knows, and backs up the AI.
const WORDS: Record<string, VibeProfile> = {
  // evenings
  candlelit: { evening: 2, romantic: 2, moody: 1 },
  candle: { evening: 2, romantic: 2, moody: 1 },
  dinner: { evening: 2, romantic: 1 },
  date: { romantic: 2, evening: 1 },
  night: { evening: 2, moody: 1 },
  wine: { evening: 2, red: 2, romantic: 1 },
  jazz: { evening: 2, retro: 2, moody: 1 },
  party: { evening: 2, playful: 2 },
  romantic: { romantic: 3 },
  moody: { moody: 3 },
  velvet: { evening: 2, moody: 2 },
  // places and weather
  bombay: { retro: 2 },
  goa: { breezy: 3, casual: 1 },
  beach: { breezy: 3, casual: 1 },
  sea: { breezy: 2, blue: 1 },
  summer: { breezy: 2, white: 1 },
  holiday: { breezy: 2, casual: 1 },
  garden: { romantic: 1, breezy: 1, green: 2 },
  picnic: { breezy: 2, playful: 1, casual: 1 },
  hills: { cosy: 2, earthy: 2 },
  forest: { earthy: 2, green: 2 },
  rainy: { cosy: 2, moody: 1 },
  rain: { cosy: 2, moody: 1 },
  monsoon: { cosy: 2, moody: 1, green: 1 },
  winter: { cosy: 3 },
  // everyday
  coffee: { cosy: 2, brown: 2 },
  cafe: { cosy: 2, brown: 1, casual: 1 },
  chai: { cosy: 2, brown: 1 },
  book: { cosy: 2, crisp: 1, brown: 1 },
  bookshop: { cosy: 2, crisp: 1, brown: 1 },
  library: { cosy: 2, crisp: 1, brown: 1 },
  cosy: { cosy: 3 },
  cozy: { cosy: 3 },
  slow: { breezy: 1, cosy: 1 },
  sunday: { casual: 2, breezy: 1 },
  college: { casual: 2 },
  brunch: { breezy: 2, casual: 1 },
  office: { crisp: 3 },
  work: { crisp: 3 },
  interview: { crisp: 3 },
  minimal: { crisp: 3, white: 1 },
  clean: { crisp: 2, white: 2 },
  "old money": { crisp: 3, cream: 2 },
  earthy: { earthy: 3 },
  // eras
  "70s": { retro: 3, brown: 1 },
  retro: { retro: 3 },
  vintage: { retro: 3 },
  record: { retro: 2 },
  vinyl: { retro: 2 },
  y2k: { y2k: 3, playful: 1 },
  "2000s": { y2k: 3, playful: 1 },
  // films and people
  poo: { y2k: 3, playful: 2, pink: 2 },
  k3g: { y2k: 2, playful: 2 },
  barbie: { pink: 3, playful: 2 },
  geet: { playful: 2, casual: 2, festive: 1 },
  "jab we met": { playful: 2, casual: 2, festive: 1 },
  "wake up sid": { casual: 2, cosy: 2, breezy: 1 },
  "dil chahta hai": { breezy: 2, casual: 2, y2k: 1 },
  "gilmore girls": { cosy: 3, casual: 1, brown: 1 },
  "stars hollow": { cosy: 3, brown: 1 },
  rory: { cosy: 2, crisp: 2 },
  "gossip girl": { crisp: 3, evening: 1, red: 1 },
  blair: { crisp: 3, romantic: 1, red: 1 },
  serena: { breezy: 1, evening: 2, earthy: 1 },
  "taylor swift": { romantic: 2, playful: 1 },
  "lover era": { romantic: 2, pink: 2, playful: 2 },
  folklore: { cosy: 3, earthy: 2, cream: 1 },
  evermore: { cosy: 3, earthy: 2, brown: 1 },
  "1989": { breezy: 2, blue: 2, retro: 1 },
  "before sunrise": { romantic: 3, casual: 2, retro: 1 },
  "mamma mia": { breezy: 3, blue: 2, playful: 1 },
  "little women": { romantic: 2, cosy: 2, earthy: 1 },
  bridgerton: { romantic: 3, blue: 1, evening: 1 },
  "pride and prejudice": { romantic: 3, earthy: 1, cream: 1 },
  "emily in paris": { playful: 3, romantic: 1, pink: 1, red: 1 },
  "sex and the city": { playful: 2, evening: 2, y2k: 1 },
  "carrie bradshaw": { playful: 2, evening: 2, y2k: 1 },
  friends: { casual: 2, y2k: 1, retro: 1 },
  "rachel green": { casual: 2, y2k: 2, crisp: 1 },
  "mean girls": { pink: 3, y2k: 3 },
  clueless: { y2k: 2, crisp: 2, playful: 2 },
  "legally blonde": { pink: 3, y2k: 2, playful: 1 },
  "devil wears prada": { crisp: 3, black: 2, y2k: 1 },
  "harry potter": { cosy: 2, crisp: 1, red: 1, brown: 1 },
  twilight: { moody: 3, blue: 1, casual: 1 },
  euphoria: { y2k: 2, evening: 2, playful: 2 },
  "yeh jawaani hai deewani": { playful: 2, casual: 2, festive: 1, blue: 1 },
  yjhd: { playful: 2, casual: 2, festive: 1, blue: 1 },
  naina: { crisp: 1, casual: 2, romantic: 1 },
  rockstar: { moody: 2, earthy: 2, retro: 1 },
  tamasha: { earthy: 2, playful: 2, breezy: 1 },
  "zindagi na milegi dobara": { breezy: 3, casual: 2 },
  znmd: { breezy: 3, casual: 2 },
  "rocky aur rani": { playful: 3, festive: 2, red: 1 },
  "om shanti om": { retro: 3, evening: 2, pink: 1 },
  "main hoon na": { y2k: 2, romantic: 1, red: 1 },
  piku: { earthy: 2, casual: 2, cosy: 1 },
  barfi: { retro: 2, romantic: 2, cosy: 1 },
  // styles with names
  coquette: { romantic: 3, pink: 2, playful: 1 },
  balletcore: { romantic: 3, pink: 2, cosy: 1 },
  ballet: { romantic: 3, pink: 2, cosy: 1 },
  cottagecore: { breezy: 2, earthy: 2, romantic: 2, green: 1 },
  cottage: { breezy: 2, earthy: 2, romantic: 2, green: 1 },
  "dark academia": { crisp: 2, moody: 2, brown: 3, cosy: 1 },
  "light academia": { crisp: 2, cream: 3, cosy: 1 },
  academia: { crisp: 2, brown: 2, cosy: 1 },
  preppy: { crisp: 3, blue: 1 },
  siren: { evening: 1, black: 2, crisp: 1 },
  "quiet luxury": { crisp: 3, cream: 2 },
  boho: { earthy: 3, breezy: 2, retro: 1 },
  bohemian: { earthy: 3, breezy: 2, retro: 1 },
  hippie: { retro: 3, earthy: 2 },
  indie: { retro: 2, casual: 2, moody: 1 },
  sleaze: { y2k: 2, black: 2, evening: 1 },
  grunge: { moody: 3, black: 2, casual: 1 },
  goth: { black: 3, moody: 3 },
  rock: { black: 2, moody: 2, retro: 1 },
  edgy: { black: 3, moody: 2 },
  streetwear: { casual: 3, y2k: 2 },
  sporty: { casual: 3, y2k: 1 },
  gym: { casual: 3, y2k: 1 },
  soft: { cosy: 2, romantic: 1, cream: 1 },
  girly: { pink: 2, romantic: 2, playful: 2 },
  feminine: { romantic: 3, pink: 1 },
  tomboy: { casual: 3, crisp: 1 },
  cute: { playful: 3, pink: 1 },
  fun: { playful: 3 },
  elegant: { evening: 2, crisp: 2, romantic: 1 },
  classy: { crisp: 3, evening: 1 },
  chic: { crisp: 2, evening: 1, black: 1 },
  parisian: { crisp: 2, romantic: 2, red: 1 },
  formal: { crisp: 3 },
  casual: { casual: 3 },
  comfy: { cosy: 3, casual: 1 },
  crisp: { crisp: 3 },
  polished: { crisp: 3 },
  breezy: { breezy: 3 },
  playful: { playful: 3 },
  evening: { evening: 3 },
  dreamy: { romantic: 3, breezy: 1 },
  nostalgic: { retro: 3, cosy: 1 },
  "main character": { romantic: 1, playful: 2, evening: 1 },
  "90s": { retro: 1, casual: 2, blue: 1, y2k: 1 },
  "80s": { retro: 3, playful: 2 },
  "60s": { retro: 3, crisp: 1 },
  disco: { retro: 3, evening: 2, playful: 1 },
  // more places and plans
  autumn: { cosy: 2, brown: 2 },
  fall: { cosy: 2, brown: 2 },
  spring: { breezy: 2, romantic: 1, pink: 1 },
  snow: { cosy: 3, white: 1 },
  sunset: { romantic: 2, breezy: 1, red: 1 },
  italy: { breezy: 2, romantic: 2, white: 1 },
  italian: { breezy: 2, romantic: 2, white: 1 },
  greece: { breezy: 3, white: 2, blue: 2 },
  paris: { romantic: 2, crisp: 2, red: 1 },
  london: { crisp: 2, moody: 1, cosy: 1 },
  "new york": { crisp: 2, black: 2 },
  tokyo: { playful: 2, y2k: 2 },
  jaipur: { festive: 2, earthy: 1, pink: 2 },
  rajasthan: { festive: 2, earthy: 2 },
  manali: { cosy: 3, earthy: 1 },
  himalaya: { cosy: 3, earthy: 1 },
  mountain: { cosy: 3, earthy: 2 },
  darjeeling: { cosy: 3, green: 1 },
  kerala: { breezy: 2, green: 2, cream: 1 },
  pondicherry: { breezy: 3, romantic: 1, white: 1 },
  kolkata: { retro: 2, romantic: 1, red: 1 },
  calcutta: { retro: 2, romantic: 1, red: 1 },
  delhi: { casual: 1, cosy: 1, festive: 1 },
  mumbai: { casual: 2, breezy: 1 },
  island: { breezy: 3 },
  pool: { breezy: 3, playful: 1 },
  vacation: { breezy: 2, casual: 1 },
  travel: { casual: 2, breezy: 1 },
  trip: { casual: 2, breezy: 1 },
  airport: { casual: 3, cosy: 1 },
  market: { breezy: 1, earthy: 2, casual: 1 },
  museum: { crisp: 2, romantic: 1 },
  gallery: { crisp: 2, black: 1 },
  art: { crisp: 1, playful: 1, earthy: 1 },
  concert: { y2k: 2, black: 2, evening: 1 },
  gig: { y2k: 1, black: 2, evening: 1 },
  festival: { earthy: 2, playful: 2, retro: 1 },
  rooftop: { evening: 2, breezy: 1 },
  bar: { evening: 3 },
  club: { evening: 3, y2k: 1 },
  cocktail: { evening: 3, romantic: 1 },
  birthday: { playful: 3, evening: 1 },
  valentine: { romantic: 3, red: 2, pink: 1 },
  christmas: { cosy: 2, red: 2, green: 1 },
  "new year": { evening: 3, playful: 1 },
  tea: { cosy: 2, romantic: 1 },
  baking: { cosy: 3, cream: 1 },
  reading: { cosy: 3, brown: 1 },
  pottery: { earthy: 3, casual: 1 },
  morning: { breezy: 1, casual: 1, white: 1 },
  class: { casual: 2, crisp: 1 },
  campus: { casual: 2, crisp: 1 },
  presentation: { crisp: 3 },
  meeting: { crisp: 3 },
  flower: { romantic: 2, pink: 1, breezy: 1 },
  strawberry: { red: 2, pink: 1, playful: 1, romantic: 1 },
  "ice cream": { playful: 2, pink: 1, cream: 1 },
  "cherry blossom": { pink: 3, romantic: 2, breezy: 1 },
  matcha: { green: 3, crisp: 1 },
  // celebrations
  haldi: { festive: 3, playful: 1 },
  garba: { festive: 3, playful: 2 },
  navratri: { festive: 3, playful: 2 },
  eid: { festive: 3, green: 1 },
  holi: { white: 2, playful: 3 },
  rakhi: { festive: 3 },
  onam: { festive: 2, cream: 3 },
  puja: { festive: 3, red: 1 },
  shaadi: { festive: 3, romantic: 1 },
  diwali: { festive: 3, evening: 1 },
  wedding: { festive: 3, romantic: 1 },
  sangeet: { festive: 3, playful: 2 },
  mehendi: { festive: 3, green: 2 },
  festive: { festive: 3 },
  // colours
  cherry: { red: 2, romantic: 1, moody: 1 },
  red: { red: 3 },
  plum: { red: 2, moody: 1 },
  pink: { pink: 3 },
  blue: { blue: 3 },
  denim: { blue: 3, casual: 1 },
  green: { green: 3 },
  brown: { brown: 3 },
  cream: { cream: 3 },
  white: { white: 3 },
  black: { black: 3, moody: 1 },
};

/** Feelings to offer when we don't know a vibe. Each one is also a word above. */
export const MOODS = ["romantic", "cosy", "breezy", "polished", "playful", "retro"] as const;

// "not too formal" shouldn't bring up formal clothes, so the word is skipped.
const NEGATED = /\b(not|no|without|isnt|never)( too| so| very| a| an| the)* \S+/g;

// Longest first, so "ice cream" is read before the colour "cream".
const LONGEST_FIRST = Object.entries(WORDS).sort(([a], [b]) => b.length - a.length);

/** Returns the tags we recognise, and whatever text was left over. */
function parse(vibe: string): { profile: VibeProfile; rest: string } {
  const words = vibe.toLowerCase().replace(/['’]/g, "").split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  let text = ` ${words.join(" ").replace(NEGATED, " ")} `;
  const profile: VibeProfile = {};

  for (const [key, tags] of LONGEST_FIRST) {
    const found = [` ${key} `, ` ${key}s `].find((form) => text.includes(form));
    if (!found) continue;
    text = text.replaceAll(found, " ");
    for (const [tag, weight] of Object.entries(tags) as [Tag, number][]) {
      profile[tag] = (profile[tag] ?? 0) + weight;
    }
  }
  return { profile, rest: text };
}

/** Adds up the tags suggested by every word we recognise in the vibe. */
export const readVibe = (vibe: string): VibeProfile => parse(vibe).profile;

const SMALL_WORDS = new Set("a an the in on at of to for and but with my me i girl girls era look outfit vibe vibes style aesthetic".split(" "));

/** True when the word list understood all of it, so there's no need to ask AI. */
export function knowsEveryWord(vibe: string): boolean {
  const { profile, rest } = parse(vibe);
  const negated = NEGATED.test(vibe.toLowerCase());
  NEGATED.lastIndex = 0;
  return !negated && Object.keys(profile).length > 0 && rest.split(" ").every((word) => !word || SMALL_WORDS.has(word));
}

/** The strongest two or three tags in plain words, such as "romantic, red and dressy". */
export function describeProfile(profile: VibeProfile): string {
  const plain: Partial<Record<Tag, string>> = { y2k: "Y2K", evening: "dressy", crisp: "polished" };
  const tags = (Object.entries(profile) as [Tag, number][])
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([tag]) => plain[tag] ?? tag);
  return tags.length > 1 ? `${tags.slice(0, -1).join(", ")} and ${tags.at(-1)}` : (tags[0] ?? "");
}

/** Higher means closer. Divided so a piece can't win just by having many tags. */
export function score(piece: Piece, profile: VibeProfile): number {
  const sum = piece.tags.reduce((total, tag) => total + (profile[tag] ?? 0), 0);
  return sum / Math.sqrt(piece.tags.length);
}
