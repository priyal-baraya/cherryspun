# Cherryspun

Cute fits, natural fabrics.

Type a mood ("70s Bombay, record shop date") and get a feed of pieces that match it, filtered by price and your size in each brand. Every piece is at least 80% natural fibre, viscose, modal or lyocell, and one tick box turns the last three off.

**Status:** first working version, using made-up sample pieces.

![The Cherryspun home page: a mood search box above a row of sample pieces](docs/home.png)

Searching "Lana Del Rey":

![Search results for "Lana Del Rey", read as moody, retro and black, with price and size filters](docs/vibe-search.png)

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000. Run the tests with `npm test`.

## Turn on AI matching

The site works without this. AI helps with moods the word list doesn't know, like "mermaid".

1. Make a free account at https://console.groq.com and create an API key. You don't need to add a card.
2. Copy `.env.example` to a new file called `.env.local`, and paste the key after `GROQ_API_KEY=`.
3. Run `npm run compare` to see whether AI beats the word list. It takes about 4 minutes and uses 30 of the day's free requests.
4. Restart the site.

Keep the key private. `.env.local` is already set to stay out of Git.

## Add a brand's real pieces

This works for shops that run on Shopify. Get the brand's permission first: the import won't run without it.

1. Copy `brands/example.json` to `brands/brand-id.json` and fill it in:
   - `permission`: when and how the brand said yes
   - `chart`: the largest bust, waist and hips each size fits, in inches
   - `tags`: feelings that suit most of its pieces (the full list is in `lib/types.ts`)
   - `only`: the pieces to add, using the last part of each product's address. `[]` adds everything that qualifies.
   - `pieces`: remove the example, leaving `{}`
2. Run `npm run import -- brand-id`. It lists what was added, what needs an answer, and what was left out.
3. Put answers the brand confirms under `pieces`, as in the example file, and run it again.
4. Show the brand its pieces with `npm run dev`. Once it agrees, set `approved` to `true` and run the import again. `npm run build` refuses until then.

Run the import again whenever you update the site, because prices and stock change.

Brand files stay out of Git. `data/imported.json` doesn't, so don't commit it until the brand has approved.

## Where things are

| Path | What it does |
|---|---|
| `lib/vibe.ts` | The word list: turns a mood into tags and scores each piece |
| `lib/vibe-ai.ts` | Asks AI about moods the word list doesn't fully know |
| `eval/` | 30 test moods that compare the word list with AI |
| `lib/search.ts` | Applies the price limit and fabric choice, then ranks by mood |
| `lib/fit.ts` | Works out your size from each brand's chart |
| `lib/fibre.ts` | Adds up the fibres in a piece and applies the 80% rule |
| `lib/pieces.ts` | The sample catalogue, plus any imported pieces |
| `lib/brands.ts` | Brand names and size charts |
| `lib/shopify.ts` | Turns a shop's products into pieces, or says why not |
| `brands/`, `data/imported.json` | What you fill in for each brand, and what the import saves |
| `lib/pairing.ts` | Picks what goes with a piece |
| `lib/shopper.ts` | Saves picks and size in the shopper's own browser |
| `lib/site.ts` | The site name, slogan and contact email |
| `app/` | The home, feed, piece, Your look and For brands pages |
| `components/` | The parts those pages are made of |

See [DECISIONS.md](DECISIONS.md) for why it works this way.

## Before it goes public

1. Set the name and contact email in `lib/site.ts`.
2. Import real pieces, then empty `SAMPLES` in `lib/pieces.ts`. The home and For brands pages name a few samples, so point those at real pieces too.
3. Update the sample-pieces note in `components/SiteFooter.tsx`.
4. Remove `robots` from `app/layout.tsx` so search engines can list the site.
