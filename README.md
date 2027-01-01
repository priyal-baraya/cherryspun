# Cherryspun

Cute fits, natural fabrics.

Type a vibe ("70s Bombay, record shop date") and get a feed of natural-fibre pieces that match it, filtered by price and by your size in each brand.

**Status:** first working version, using made-up sample pieces.

## Run it

```
npm install
npm run dev
```

Then open http://localhost:3000. Run the tests with `npm test`.

## Turn on AI matching

The site works without this. AI helps with vibes the word list doesn't know, like "mermaid".

1. Make a free account at https://console.groq.com and create an API key. You don't need to add a card.
2. Copy `.env.example` to a new file called `.env.local`, and paste the key after `GROQ_API_KEY=`.
3. Run `npm run compare` to see whether AI beats the word list. It takes about 4 minutes and uses 30 of the day's free requests.
4. Restart the site.

Keep the key private. `.env.local` is already set to stay out of Git.

## Where things are

| Path | What it does |
|---|---|
| `lib/vibe.ts` | The word list: turns a vibe into tags and scores each piece |
| `lib/vibe-ai.ts` | Asks AI about vibes the word list doesn't fully know |
| `eval/` | 30 test vibes that compare the word list with AI |
| `lib/search.ts` | Applies the fibre and price limits, then ranks by vibe |
| `lib/fit.ts` | Works out your size from each brand's chart |
| `lib/fibre.ts` | Adds up the natural fibre in a piece |
| `lib/pieces.ts` | The sample catalogue |
| `lib/pairing.ts` | Picks what goes with a piece |
| `lib/shopper.ts` | Saves picks and size in the shopper's own browser |
| `lib/site.ts` | The site name, slogan and contact email |
| `app/` | The home, feed, piece, Your look and For brands pages |
| `components/` | The parts those pages are made of |

See [DECISIONS.md](DECISIONS.md) for why it works this way.

## Before it goes public

1. Set the name and contact email in `lib/site.ts`.
2. Replace the sample pieces in `lib/pieces.ts` with real ones, and add each shop link as `url`. That turns on the Buy button.
3. Update the sample-pieces note in `components/SiteFooter.tsx`.
4. Remove `robots` from `app/layout.tsx` so search engines can list the site.
