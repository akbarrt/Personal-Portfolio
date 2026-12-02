# Personal portfolio

The portfolio of Akbar Noviandi. Static React build with a Supabase-backed blog and contact form.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

`npm run dev` prints the local URL. Without Supabase keys the site still runs: the blog shows an error state and the contact form reports that it is not connected.

## Scripts

```bash
npm run dev          # Vite dev server
npm run build        # tsc -b && vite build
npm run preview      # serve the production build
npm run typecheck    # strict TypeScript check
npm run lint         # ESLint
npm run format       # Prettier
```

There is no test suite.

## Content

- `src/data/profile.ts`: name, headline, links, CV path, languages, about copy.
- `src/data/projects.ts`: project list. Optional fields (`image`, `demoUrl`, `role`, `problem`, `highlights`) are hidden when absent.
- `src/data/courses.ts`: empty on purpose. The About page hides the section while it is empty.

Set `profile.cvUrl` to a file path or URL to enable the CV button. While it is `null`, the button is disabled and labeled "Coming soon".

## Cat cursor

The cursor animation is implemented by `src/components/CatCursor.tsx` and uses the PNG frames in `public/pet_cursor/`. It starts enabled on desktop and can be toggled with the cat button in the navbar. The preference is saved locally in the browser; `public/pet_cursor.js` is not needed because the React component owns the behavior.

## Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Copy the project URL and anon key into `.env`:

```bash
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

The frontend only uses the anon key. Row level security allows public reads of published posts and public inserts into `messages`, with no read access to messages.

Publish a post from the Supabase dashboard by inserting a row into `posts` with `published = true`. The Blogs link appears in the navbar only when at least one published post exists.

## Deploy

`npm run build` writes `dist/`. Deploy that folder to Cloudflare Pages, Vercel, or Netlify and set the two `VITE_SUPABASE_*` variables in the host dashboard. `public/_redirects` provides the SPA fallback.
