# Decisions

## 1. Mood matching starts with a dictionary, not AI
Each known word points to tags such as `romantic` or `retro`, and pieces are ranked by how many of those tags they share. It's free, instant and easy to test, and it gives us a score that an AI version has to beat.

**Limits:** it only knows the words we wrote, and it can't understand "not too formal". When it recognises nothing, the app says so and shows everything. Decision 11 covers how AI helps.

## 2. We never guess fabric
A piece with no listed fabric is left out of results, and so is anything under 80% natural fibre, viscose, modal and lyocell combined. That rule is fixed for the whole site, so shoppers don't have to choose a percentage.

Viscose, modal and lyocell aren't natural: they start as wood pulp and are made with chemicals. They're soft and breathable, so searches include them by default to give shoppers more to choose from, and a tick box turns them off. With the box unticked, pieces must be at least 80% natural fibre. Each label shows only the percentages. Polyester, nylon and acrylic never count. "Goes with it" suggestions stay at least 80% natural, so they suit shoppers who turned the others off.

## 3. Size is worked out per brand
The same body can be an M in one brand and an L in another, so measurements are compared with each brand's own chart. A 0.2 inch allowance stops inch-to-cm rounding from changing someone's size.

## 4. The search lives in the page address
`/feed?vibe=...&price=5000&viscose=yes` makes a search shareable and keeps the back button working. Sizes and measurements are personal, so they never go in the address.

## 5. Fabric is judged piece by piece, not brand by brand
A brand that also sells polyester can still be on Cherryspun. Only its pieces that meet the 80% rule appear. This gives shoppers more variety without weakening the promise, and we describe pieces by their fabric, never brands as "sustainable".

## 6. Every photo has the same 4:5 shape
An earlier design staggered the heights. Equal photos keep names and prices lined up, show the best matches left to right, and suit brand photos better.

## 7. The desktop site puts clothes first, with no sidebar
The first version split the home page in half and kept filters in a left column. Now the filters sit in one line above a full-width feed, and the best match gets a wide photo. This gives the clothes more room.

## 8. The Buy button stays off until a piece has a real shop link
Sample pieces say there's no shop to open yet. When a link exists, the commission note sits right beside the button, and the link is marked as sponsored.

## 9. The site says how it read a mood
Results show a line such as "We read this as brown, polished and moody". If it doesn't know the mood, it says so and offers six feelings to choose from.

**How good is the word list?** On 30 new moods that weren't used to write it, it knew 10. That is the score an AI version has to beat. The list: Notting Hill bookstore, Phoebe Buffay, Kabir Singh's girlfriend, mermaid, whimsigoth, tenniscore, Sunday brunch in Bandra, long drive, ice cream date, Lana Del Rey, Bollywood heroine 90s, meeting his parents, farewell party, studying at 2am, fairy, cowboy, vanilla girl, tomato girl summer, thrift store, Phoebe Bridgers concert, house party, temple visit, train journey, cherry blossom, Kal Ho Naa Ho, Aisha movie, Sonam Kapoor, lazy weekend, Hogwarts library, mob wife.

## 10. Picks and measurements stay in the shopper's browser
They survive a refresh without an account, and nothing is sent to us. A shared look only puts the pieces in the link, never the shopper's size.

## 11. AI reads only the moods the word list can't
The AI returns the same tags and weights as the word list, so ranking works the same way and is still easy to explain. It never picks clothes or states facts about them.

**Keeping it free:** we use Groq's free plan, which listed about 100 requests a day when we checked on 1 January 2027. Moods the list fully knows never go to AI. Answers are remembered until the site restarts, and each running copy of the site sends at most 90 new moods a day. Past the limit, shoppers get the word list. We skipped Google's free Gemini plan because its terms rule out sites that under-18s are likely to use.

**When AI fails:** the word list answers instead. We wait 6 seconds at most, then skip AI for a minute so other shoppers don't wait too.

**Privacy:** only the typed mood is sent, never size, measurements or picks. The footer says so.

**Is it better?** Yes. On 1 January 2027, `npm run compare` ran the 30 moods from decision 9 through both: the word list passed 10 and AI passed 29. AI typically took 0.6 seconds, and 1.1 at most.

**How far to trust that:** a mood passes if one of its three strongest tags is one we expected and none is clearly wrong, which is a generous test. We wrote the expected tags ourselves, it was one run, and it checks the tags, not whether shoppers like the clothes. Edit `eval/vibes.json` to change the expected tags.

## 12. A dress is a whole outfit
It takes the place of a top and a bottom, so a look only needs a dress and a bag or scarf. Measurements must fit at the bust, waist and hips. This may hide loose dresses that would fit, which is better than suggesting one that won't.

## 13. The import asks instead of guessing
Shops describe fabric in many ways, so the import only trusts a percentage on the shop's own fabric line, and only if it adds up to 100. "Handloom cotton" with no number, or "100% modal silk", goes on a list of questions for the brand. It leaves out pieces with under 80% natural fibre, viscose, modal and lyocell combined, sets, sold-out pieces, and pieces whose lining is described as something like crepe or polyester. If the shop doesn't mention a lining, we don't know about it.

**Permission comes first.** The import won't run until the brand's permission is written down, and the site won't build while any brand is still waiting to approve its pieces.
