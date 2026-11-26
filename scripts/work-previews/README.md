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

## Recording the MySQL projects

Unspoken Poetry, Storyteller Nepal and Ektukra Quotes Nepal need MySQL. Use XAMPP's MySQL,
or a private MariaDB on another port so XAMPP's data is never touched, and pass the connection
on the command line (it wins over each project's `.env`):

```bash
DB="DB_HOST=127.0.0.1 DB_PORT=3307 DB_USER=root DB_PASSWORD="
# Unspoken: API on 5050, site on 3101
(cd "Unspoken Ektukra/backend" && env $DB DB_NAME=unspoken_live npm run db:setup && env $DB DB_NAME=unspoken_live PORT=5050 EKLO_ENABLED=false YOUTUBE_SYNC_ENABLED=false node src/server.js)
(cd "Unspoken Ektukra/frontend" && API_URL=http://localhost:5050 npx next dev -p 3101)
# Storyteller: API on 4000, site on 3102 (create database storyteller_nepal first, then db:migrate + db:seed)
(cd "Storyteller Nepal/frontend" && NEXT_PUBLIC_API_URL=http://localhost:4000/api npx next dev -p 3102)
# Ektukra Quotes: site on 3103
(cd "Ektukra Quotes Nepal" && env $DB DB_NAME=quotes_nepal npm run db:setup && env $DB DB_NAME=quotes_nepal npx next dev -p 3103)

node record.mjs unspoken-poetry storyteller-nepal ektukra-quotes-nepal
```

Known issue: Storyteller's `db:seed` inserts explicit NULLs into NOT NULL columns that have
defaults (`workflow_status`, `event_type`, ...), so a fresh database fails to seed.
