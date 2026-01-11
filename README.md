# Spotify Swiss Knife

A fully functional, serverless web application built with Node.js, TypeScript, and Next.js, designed for deployment on Vercel. This application provides advanced Spotify playlist management and analytics tools in a polished, user-friendly interface with full dark and light mode support.

## Features

- **Shuffle Playlist**: Shuffle tracks in a playlist either in-place or create a shuffled copy with true random shuffling.
- **Smart Sampler**: Sample random tracks from multiple playlists and combine them into a new playlist with deduplication and optional shuffling.
- **Playlist Deduplicator**: Remove duplicate tracks from a playlist based on track ID, keeping first or last occurrence.
- **Playlist Sorter**: Sort playlist tracks by artist, track name, album, release date, or popularity in ascending or descending order.
- **Bulk Add/Remove Tracks**: Add or remove tracks across multiple playlists with filtering by artist, explicit content, or popularity.
- **Liked Songs Export**: Export user's saved tracks into a new playlist.
- **Playlist Cloner**: Clone a playlist including tracks and metadata.
- **Playlist Analyzer**: Generate statistics including total duration, artist distribution, and audio features.
- **Rate-Limit-Safe Engine**: All operations incorporate batching, retries on 429 errors, and exponential backoff.
- **Progress Tracking**: Long-running operations tracked via job IDs with front-end polling for status updates.
- **Responsive UI**: Mobile and desktop friendly with smooth theme toggle and system preference detection.
- **Authentication**: Secure Spotify OAuth with automatic token refresh.

## UI & Theme

- Built with Next.js Pages Router and TailwindCSS.
- Dark Mode: Black background, white text, green accents, dark gray cards.
- Light Mode: White background, black text, green accents.
- Theme toggle in header with localStorage persistence and system preference detection.
- Dashboard with utility cards, playlist picker with search/filter, multi-select checkboxes, and progress bars.
- Authentication flow with login button, loading states, and user avatar display.

## Installation & Deployment

### Prerequisites

- Node.js 18+
- npm or yarn
- Spotify Developer Account with registered application

### Local Development

1. Clone the repository:
   ```
   git clone <repository-url>
   cd spotify-swiss-knife
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up Spotify API credentials:
   - Create a Spotify app at [Spotify Developer Dashboard](https://developer.spotify.com/dashboard)
   - Set redirect URI to `http://localhost:3000/api/auth/callback`
   - Copy client ID and secret to `.env` file

4. Run development server:
   ```
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in browser.

### Deployment to Vercel

1. Push code to GitHub repository.

2. Connect repository to Vercel:
   - Import project in Vercel dashboard
   - Set environment variables: `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REDIRECT_URI` (update redirect URI for production domain)

3. Deploy automatically on push.

## Usage

1. Log in with Spotify account.
2. Select playlists from the picker.
3. Choose a utility and configure options.
4. Execute operation and monitor progress.
5. View results or open created/modified playlists in Spotify.

## Project Structure

```
spotify-swiss-knife/
├─ public/
│  └─ icons/
├─ src/
│  ├─ pages/
│  │  ├─ _app.tsx
│  │  ├─ index.tsx
│  │  ├─ dashboard.tsx
│  │  ├─ api/
│  │  │  ├─ auth/
│  │  │  │  ├─ login.ts
│  │  │  │  ├─ callback.ts
│  │  │  │  └─ refresh.ts
│  │  │  ├─ playlists/
│  │  │  │  ├─ shuffle.ts
│  │  │  │  ├─ smartSampler.ts
│  │  │  │  ├─ deduplicate.ts
│  │  │  │  ├─ sort.ts
│  │  │  │  ├─ bulk.ts
│  │  │  │  ├─ exportLiked.ts
│  │  │  │  ├─ clone.ts
│  │  │  │  └─ analyze.ts
│  │  │  └─ utils/
│  │  │     └─ rateLimitSafe.ts
│  │  └─ status/[jobId].ts
│  ├─ components/
│  │  ├─ PlaylistPicker.tsx
│  │  ├─ UtilityCard.tsx
│  │  ├─ ProgressBar.tsx
│  │  ├─ ThemeToggle.tsx
│  │  └─ Header.tsx
│  ├─ lib/
│  │  ├─ spotifyClient.ts
│  │  ├─ auth.ts
│  │  └─ jobs.ts
│  └─ styles/
│     ├─ globals.css
│     └─ theme.css
├─ .env
├─ package.json
├─ tsconfig.json
├─ tailwind.config.js
└─ README.md
```

## Authentication

Uses Spotify OAuth 2.0 Authorization Code Flow with PKCE. Tokens stored securely with HTTP-only cookies. Automatic refresh handled server-side.

## Contributing

1. Fork the repository.
2. Create feature branch.
3. Make changes with tests.
4. Submit pull request.

## License

MIT License.

## Support

For issues or questions, open a GitHub issue or contact the maintainer.