# Work previews

Records each project as a real scroll-through video for the "Selected work" previews:
the site loads (loader and intro included), then scrolls from the first screen to the footer
with real mouse-wheel input, on a laptop (1280x800) and a phone (390x844).

```bash
cd scripts/work-previews
npm install                          # once
npm run record                       # all projects
node record.mjs hotel-pashupati      # one project
node record.mjs --only desktop       # skip phone recordings
```

Output: `public/videos/work/<slug>-desktop.mp4`, `<slug>-mobile.mp4` and posters in
`public/images/work/<slug>/`. Needs Google Chrome.

## Adding a project

1. Add it to `PROJECTS` in `record.mjs` (a live `url`, or a built `dir` to serve locally).
2. Run `node record.mjs <slug>`.
3. Add it to `src/content/projects.ts` with `preview: preview("<slug>")`.

Green Peace Lincoln College is not online; record it from a fresh build:
`GPLC_DIST=/path/to/build/dist node record.mjs green-peace-lincoln-college`.

## Recording the POS (app tour)

Apps behind a login are recorded with a scripted tour (`tours/<slug>.mjs`) instead of a scroll.
The Hotel Pashupati POS is the "POS system" folder (Next.js + Prisma + PostgreSQL). Never point
the tour at real data: run a copy on a fresh database with the project's own demo seed.

```bash
rsync -a --exclude node_modules --exclude .next --exclude '.env*' --exclude .git "../../../POS system/" /path/to/pos-demo/
cd /path/to/pos-demo && npm install
export DATABASE_URL="postgresql://postgres@127.0.0.1:5433/hotel_pos_demo"   # any empty PostgreSQL database
npx prisma generate && npx prisma db push && npx tsx prisma/seed.ts
NEXTAUTH_SECRET=demo NEXTAUTH_URL=http://localhost:3104 npx next dev -p 3104
node record.mjs hotel-pashupati-pos     # logs in with the seed's demo owner PIN
```

## Recording the Real Estate portal (app tour)

The "REAL" folder (React + Express + SQLite). Run a copy with a fresh database: the server
seeds its own sample listings, and the tour signs up a demo agent each run.

```bash
rsync -a --exclude node_modules --exclude '*.db' --exclude .git --exclude .env "../../../REAL/" /path/to/real-demo/
cd /path/to/real-demo && npm install && (cd client && npm install)
(cd client && REACT_APP_API_URL=http://localhost:5099 CI=false npx react-scripts build)
PORT=5099 JWT_SECRET=demo node server/index.js
node record.mjs real-estate-portal
```
