# CineVault — Dark Cinema Movie Discovery

A modern, dark cinema-style movie discovery web application built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, powered by server-side **TMDB API** integration.

## Features

- **Home (`/`)**: Full-bleed trending hero banner plus horizontal shelves for Trending, Top Rated, and Upcoming movies.
- **Search & Browse (`/browse`)**: Live debounced search bar, interactive genre filter chips, and pagination.
- **Movie Detail (`/movie/[id]`)**: Cinematic backdrop, poster, rating, release date, runtime, genre tags, overview, top billed cast, and embedded YouTube trailer.
- **Watchlist (`/watchlist`)**: Personal watchlist saved in `localStorage` with cross-tab sync and live navbar counter badge.
- **Server-Side Security**: `TMDB_API_KEY` stays strictly in `.env.local` on the server and is never exposed to the client.

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and add your TMDB API key (v3 key or v4 Read Access Token):
   ```env
   TMDB_API_KEY=your_tmdb_api_key_here
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:3000](http://localhost:3000).
