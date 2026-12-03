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

Apple Ball College (source folder "Green Peace Lincon College") is not online; record it from a
fresh build into a scratch folder: `npx vite build --outDir /tmp/abc-dist --emptyOutDir`, then
`ABC_DIST=/tmp/abc-dist node record.mjs apple-ball-college`. Its long 3D page is encoded with
`quality: "low"` so the files stay around 3 to 4 MB.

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

## Recording the Thuprai replica (app tour)

The "Thurai" folder (React + Express). Its server writes orders to `server/data/orders.json`, so
record a copy, never the original folder:

1. `rsync -a --exclude node_modules --exclude dist "Thurai/" /tmp/thuprai-demo/`, then `npm ci` there.
2. `npx vite build`, then start `PORT=5050 node server/server.js` and `npx vite preview --port 5055`
   (the preview proxies `/api` to port 5050).
3. `node record.mjs thuprai-replica` (or set `THUPRAI_DEMO_URL`).

The tour switches to English, opens the e-book reader, searches, checks out with eSewa (simulated),
plays an audiobook and ends on the publisher admin. It calls `poster()` on the home screen.
