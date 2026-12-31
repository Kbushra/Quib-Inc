# Quib Inc.

Games, websites and other stuff that I get involved in.

# Setting up the project

Upon opening the project, run ``npm i``.
Test using ``npm run dev``.
Start using ``npm run start``.

The website will be available at [http://localhost:3000](http://localhost:3000).

# Backend

The forms post to `/api/contact`, which forwards mail through postmail. Copy `.env.example` to `.env.local` and fill in the tokens for local development, or update the environment variables in Vercel for deployment.

# Paths

- `app/` — routes and metadata
- `app/api/` - backend routes
- `components/` — shared UI
- `lib/` — shared data and functions between scripts
- `public/assets/` — audio, images and videos
- `public/games/` — browser and pc builds
- `public/projects/` — standalone projects
