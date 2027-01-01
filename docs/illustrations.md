# Recipe illustrations

Every recipe gets two watercolor pictures: the finished dish and its ingredients.
Started Jan 1, 2027. Pace: 10 recipes (20 pictures) per weekday, no weekends.
Nothing goes live without Salah's yes.

## What is done

A recipe is done when its JSON file in `data/recipes/` has an `images` field.
`python3 scripts/next-illustration-batch.py 10` prints how many are done and the
next 10 recipes to illustrate, with their ingredients.
Order: recipes linked from blog posts first, then all others.

## Rules

- Strictly halal. No pork, lard, gelatin, wine, beer, sake, mirin or any alcohol
  in a picture, even if an old ingredient line mentions one. Check every
  ingredient list before writing the prompt; if a recipe still lists anything
  haram, skip it and report it instead of drawing it.
- No people, no hands, no faces. No text, labels, logos, bottles or packaging.
- Look at every picture before it is used. Redo any that breaks a rule, shows
  an ingredient the recipe does not use, or has garbled shapes.

## Image tool

- Composio tool `GEMINI_GENERATE_IMAGE` (instant account, billed to the Composio
  wallet). Send all prompts of a batch in one `COMPOSIO_MULTI_EXECUTE_TOOL` call.
- Only a 1:1 picture is possible; output is 1024 x 1024 JPEG.
- Prompt: 1 to 1,000 characters.
- Cost seen on Jan 1, 2027: about $0.042 per picture, so about $0.85 per batch of 20.
- The answer gives `data.image.s3url`. That link expires after 1 hour, so
  download the file right away.

## Prompts

Dish picture (fill in the dish and what it looks like, from the recipe):

> Hand-painted watercolor and ink food illustration, warm editorial cookbook style, soft cream paper background, palette of terracotta, olive green, saffron yellow and charcoal lines. Subject: {DISH, served how, main visible parts, one simple side if typical}. No people, no hands, no text, no logos, no alcohol, no pork. Clean centered composition with generous empty space around.

Ingredients picture (list only what the recipe uses, as things you can see):

> Hand-painted watercolor and ink illustration, warm editorial cookbook style, soft cream paper background, palette of terracotta, olive green, saffron yellow and charcoal lines. Top-down flat lay of the raw ingredients for {DISH}, each item separate with space between: {ITEM, ITEM, ...}. No people, no hands, no text, no labels, no bottles, no packaging, no logos, no alcohol, no pork.

Liquids go in small dishes or jugs (never bottles); spices in small bowls.

## Files and code

- Convert each JPEG to WebP, quality 80, 1024 x 1024 (about 100 KB each).
- Save as `public/illustrations/recipes/{cuisine}/{slug}-dish.webp` and
  `public/illustrations/recipes/{cuisine}/{slug}-ingredients.webp`, where
  `{cuisine}` is the first folder under `data/recipes/`.
- Add to the recipe JSON (keep its 2-space indent and its other fields):
  `"images": {"dish": "/illustrations/recipes/{cuisine}/{slug}-dish.webp", "ingredients": "/illustrations/recipes/{cuisine}/{slug}-ingredients.webp"}`
- The recipe page (`src/app/cuisine/[slug]/[category]/[recipe]/page.tsx`)
  already shows both pictures and adds the dish picture to the Recipe schema and
  social previews when `images` is set. No code change is needed per batch.

## Shipping a batch

1. Commit the 20 WebP files and the 10 JSON edits to a new branch
   `illustrations-YYYY-MM-DD` made from `main`. Do not merge.
2. Send Salah the pictures (a contact sheet of the 10 dishes and one of the 10
   ingredient spreads is enough) with the recipe names, the cost, and the question
   whether to put them live.
3. Only after his yes: merge the branch into `main`, wait for the Vercel
   production deploy, and check each recipe page shows both pictures.

## Batches

- 2027-01-01: beef-teriyaki, yakitori, miso-soup, tsukemono, butter-chicken,
  tandoori-chicken, chicken-tikka-masala, dal-makhani, chicken-biryani, lassi.
  Live. Cost $0.81.
