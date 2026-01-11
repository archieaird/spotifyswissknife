import SpotifyWebApi from 'spotify-web-api-node';

export function createSpotifyClient(accessToken: string): SpotifyWebApi {
  const client = new SpotifyWebApi({
    clientId: process.env.SPOTIFY_CLIENT_ID,
    clientSecret: process.env.SPOTIFY_CLIENT_SECRET,
    redirectUri: process.env.SPOTIFY_REDIRECT_URI,
  });

  client.setAccessToken(accessToken);
  return client;
}

export interface PlaylistTrack {
  id: string;
  name: string;
  artists: { name: string }[];
  album: { name: string; release_date: string };
  duration_ms: number;
  popularity: number;
  explicit: boolean;
  external_urls: { spotify: string };
}

export interface AudioFeatures {
  id: string;
  danceability: number;
  energy: number;
  key: number;
  loudness: number;
  mode: number;
  speechiness: number;
  acousticness: number;
  instrumentalness: number;
  liveness: number;
  valence: number;
  tempo: number;
  duration_ms: number;
  time_signature: number;
}

export async function getAllPlaylistTracks(client: SpotifyWebApi, playlistId: string): Promise<PlaylistTrack[]> {
  const tracks: PlaylistTrack[] = [];
  let offset = 0;
  const limit = 100;

  while (true) {
    const response = await client.getPlaylistTracks(playlistId, {
      offset,
      limit,
      fields: 'items(track(id,name,artists(name),album(name,release_date),duration_ms,popularity,explicit,external_urls)),total',
    });

    const items = response.body.items.map(item => item.track).filter(track => track !== null) as PlaylistTrack[];
    tracks.push(...items);

    if (tracks.length >= response.body.total) break;
    offset += limit;
  }

  return tracks;
}

export async function getAllSavedTracks(client: SpotifyWebApi): Promise<PlaylistTrack[]> {
  const tracks: PlaylistTrack[] = [];
  let offset = 0;
  const limit = 50;

  while (true) {
    const response = await client.getMySavedTracks({
      offset,
      limit,
    });

    const items = response.body.items.map(item => item.track);
    tracks.push(...items);

    if (tracks.length >= response.body.total) break;
    offset += limit;
  }

  return tracks;
}