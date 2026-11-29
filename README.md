# Full-Stack Developer Textbooks — Download Site

A black-and-white Next.js download hub for the fourteen-book Full-Stack
Developer Textbook Series. White background, black UI details, each book's
own accent colour used sparingly on its card. Styled exclusively with
Tailwind CSS (v4). App Router, TypeScript, no `src` folder.

## Run it

```sh
npm install
npm run dev
```

Then open http://localhost:3000.

## Build

```sh
npm run build
npm run start
```

## What's inside

- `app/` — layout (header + footer), home page (hero, search, category
  filter, book grid)
- `lib/books.ts` — the 14 books: title, description, pages, chapters,
  level, category, accent colour, topics, PDF and cover paths
- `public/books/` — the 14 textbook PDFs (logo-stamped versions)
- `public/covers/` — generated cover image for each book
- `public/logo.jpg` — Launch Narrative Software logo, shown small in the
  header
