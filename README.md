# Movie Tracker

A movie tracking app built with Next.js and TypeScript. Search for movies, view details, and save your favorites to a watchlist.

## Stack

- Next.js 15 (App Router)
- TypeScript
- TanStack Query
- Tailwind CSS
- TMDB API

## Features

- Search movies with caching
- Trending movies with infinite scroll
- Detailed movie pages with similar movies
- Watchlist with optimistic updates
- Filter by genre and sort by rating or date

## Getting Started

1. Clone the repo
2. Run `npm install`
3. Create `.env.local` with your TMDB API key
4. Run `npm run dev`

## Environment Variables

| Variable | Description |
|---|---|
| NEXT_PUBLIC_TMDB_API_KEY | Your TMDB API key from themoviedb.org |

