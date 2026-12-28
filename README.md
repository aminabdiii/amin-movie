# AminMovie

A mobile-first movie and TV guide built with React, React Router and Vite. The home page and genre collections use a bundled selection of 30 titles. Online search and details for other titles use OMDb.

## Local development

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

For online search, set `OMDB_API_KEY` in the server environment or in an ignored `.env.local` file before starting Vite. Use a new key. Never prefix it with `VITE_` or commit it. The bundled collection still works without a key. An unavailable online search is labeled and only local matches are shown.

## Checks

```sh
npm test
npm run lint
npm run typecheck
npm run build
npm run preview
```

The test suite uses Node’s test runner and stubbed responses. TypeScript checks JavaScript and JSX without emitting files. Verify a real search separately with the server configured.

## Runtime

- Both Vite development and preview attach the same `/api/movies` handler as the Vercel Node function in `api/movies.js`. For Vercel, set `OMDB_API_KEY` in the deployment environment. Serving only `dist/` provides no live API.
- Search links use `/Home?query=Matrix` with optional `type` and `page`. Existing `/MovieDetails?id=tt0816692`, `/watchlist` and `/About` routes remain valid.
- Bookmarks use the existing `watched` array of IMDb IDs in browser storage, scoped to the site origin. Opening IMDb from the details page also saves a title. No account is required.
- The collection snapshot in `src/catalog.json` uses the OMDb response fields. The first six entries of each type appear on Discover. Poster files use IMDb IDs. Featured slides are selected in `src/components/header/HeroSection.jsx`.

## Credits

The brand mark and favicon come from [Amin Abdi’s portfolio](https://aminabdi.vercel.app/). Film metadata comes from [OMDb](https://www.omdbapi.com/). Collection posters and three featured stills come from [TMDB](https://www.themoviedb.org/). The Dune featured image is generated artwork. Confirm the relevant data and image permissions before public distribution.

## About the developer

[Amin Abdi](https://aminabdi.vercel.app) · Software Engineer

I built AminMovie with React and React Router so you can search OMDb, explore a title, and keep a watchlist in your browser.

[GitHub](https://github.com/aminabdiii) · [LinkedIn](https://www.linkedin.com/in/amin-abdi-340273349/) · [Telegram](https://t.me/AminAP9) · [Instagram](https://www.instagram.com/aminabdi.work/) · [Email](mailto:aminabdiii2006@gmail.com) · [Contact](https://aminabdi.vercel.app#contact)
