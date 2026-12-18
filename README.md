# NexLearn web application (Next.js)

1. `npm install`
2. `cp .env.example .env.local` and adjust if needed
3. `npm run dev` (development) or `npm run build && npm start` (production), on http://localhost:3000

Content comes from the Sanity project managed by `nexlearn-cms`; run that Studio separately with `npm run dev` (http://localhost:3333).
If Sanity is unreachable or empty, `data/sanity-seed.json` is used.

Enquiries and the admin account are stored in `data/`. To keep existing records, copy
`server/data/enquiries.json` and `server/data/admin-auth.json` from the old project into `data/`.
This file storage needs a server with a persistent disk and a single instance.
