# Andean Stays

Bilingual curated hotel directory and editorial travel guide for the Andean region. Version 1 launches on Peru: Lima, Cusco, and the Sacred Valley.

The site is a Next.js App Router project with TypeScript and Tailwind CSS. There is no database in v1. Stays live in typed data files, and Journal articles live in MDX, behind a small data layer so a CMS or Supabase can be added later without rewriting the frontend.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000). The root path redirects to `/en` or `/es`.

```bash
npm run typecheck
npm run lint
npm run build
```

## Structure

- `src/app/[locale]/` — English and Spanish routes
- `src/lib/data/` — countries, regions, neighborhoods, budgets, vibes, stays, and Journal metadata
- `src/lib/affiliates.ts` — the only place booking URLs are configured
- `src/content/journal/en` and `src/content/journal/es` — MDX article drafts
- `src/components/` — header, filters, stay cards, directory, and article layout
- `public/images/placeholders/` — editorial placeholders until licensed photos exist

Locale routes:

- `/en` and `/es` — home, with the full stays list and filters at `#stays`
- `/en/peru` and `/es/peru` — choose Lima, Cusco, or the Sacred Valley
- `/en/peru/lima` — region directory, same pattern for `cusco` and `sacred-valley`
- `/en/peru/lima/stays/hotel-b` — stay page
- `/en/journal/...` and `/es/revista/...` — Journal

Filters live in the query string, for example `/en?budget=boutique#stays` or `/en/peru/lima?neighborhood=barranco`. Neighborhood options depend on the selected region. Old `/en/peru?region=...` directory URLs redirect to the matching filtered list.

## Add a stay

1. Add a typed object to `src/lib/data/stays.ts`.
2. Give it a slug, country, region, neighborhood, budget, vibe tags, bilingual `why` and `tip`, and one `image` path.
3. Add the same slug to `src/lib/affiliates.ts` with an empty string until a real partner URL exists.
4. If the stay needs a new neighborhood, add that neighborhood to `src/lib/data/taxonomy.ts` and list it on the region.

The stay page, directory cards, sitemap, and Journal links all read from that data layer.

## Add a Journal article

1. Add metadata to `src/lib/data/journal.ts`, including English and Spanish slugs, featured stay slugs, and the filtered directory path.
2. Write the English draft in `src/content/journal/en/` and the Spanish draft in `src/content/journal/es/`.
3. Register both files in `src/lib/journal-content.ts`.

Keep facts limited to the stay data or a source you have checked. Do not invent prices, ratings, or reviews.

## Add a country

Adding Bolivia, Chile, or Ecuador should mostly mean adding data:

1. Set the country to `live` in `src/lib/data/countries.ts`.
2. Add its regions and neighborhoods in `src/lib/data/taxonomy.ts`.
3. Add its stays in `src/lib/data/stays.ts`.
4. Add country routes if you want a landing page beyond the existing Peru folder shape. A later country can follow the same pattern, for example `/en/bolivia/la-paz`.

The country switcher already lists the planned countries as Soon / Pronto.

## Affiliate links

Put partner booking URLs in `src/lib/affiliates.ts`, keyed by stay slug. While a URL is empty, the stay page does not show a Check rates button. When a URL is present, the button uses `rel="sponsored nofollow"`.

The footer includes a short affiliate disclosure in both languages.

## Photos

Destination photographs for the hero, region pages, and Journal live in `public/images/destinations/`. Credits, photographers, and licenses are in `PHOTO_CREDITS.md` and on `/en/credits` and `/es/creditos`.

Each stay has one `image` field. Until a hotel grants permission for its own photographs, that field points at a local placeholder. When licensed hotel photographs are available, drop the files into `public/images/stays/` and change that field. Do not hotlink hotel photos.

## Altitude-Friendly

A stay gets this tag when it is in a Sacred Valley town lower than Cusco city, or when the property publicly confirms oxygen support or an on-site hyperbaric chamber. Lima stays are not tagged, because the filter is about Andean altitude rather than sea level.

## Budget labels

The `$` to `$$$$` bands are approximate editorial guidance in USD per night, not checked live rates. The site labels them that way.
