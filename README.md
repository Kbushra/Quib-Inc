# Quib Inc.

Games, websites and other stuff that I get involved in.

Upon opening the project, run ``npm i``.
Test using ``npm run dev``.
Start using ``npm run start``.

The website will be available at [http://localhost:3000](http://localhost:3000).

## Contact forms

The forms post to `/api/contact`, which forwards mail through postmail. Copy `.env.example` to `.env.local` and fill in the tokens for local development, or update the environment variables in Vercel for deployment.

## Where things live

- `app/` — routes, metadata and the global design system (`app/globals.css`)
- `components/` — shared UI
- `lib/site.ts` — all games, tracks, projects, devlog entries and contact details
- `public/assets/` — artwork and videos
- `public/games/` — browser-playable game builds and downloads
- `public/projects/` — standalone projects
