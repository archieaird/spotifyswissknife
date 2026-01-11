import { NextApiRequest, NextApiResponse } from 'next';

export interface SpotifyTokens {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  token_type: string;
}

export async function refreshAccessToken(refreshToken: string): Promise<SpotifyTokens | null> {
  const clientId = process.env.SPOTIFY_CLIENT_ID!;
  const clientSecret = process.env.SPOTIFY_CLIENT_SECRET!;

  const auth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

  try {
    const response = await fetch('https://accounts.spotify.com/api/token', {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${auth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
      }),
    });

    if (response.ok) {
      const data = await response.json();
      return {
        access_token: data.access_token,
        refresh_token: data.refresh_token || refreshToken, // Spotify may not return new refresh token
        expires_in: data.expires_in,
        token_type: data.token_type,
      };
    }
  } catch (error) {
    console.error('Error refreshing token:', error);
  }

  return null;
}

export function getTokensFromCookies(req: NextApiRequest): SpotifyTokens | null {
  const accessToken = req.cookies['spotify_access_token'];
  const refreshToken = req.cookies['spotify_refresh_token'];
  const expiresAt = req.cookies['spotify_expires_at'];

  if (!accessToken || !refreshToken || !expiresAt) {
    return null;
  }

  return {
    access_token: accessToken,
    refresh_token: refreshToken,
    expires_in: parseInt(expiresAt) - Date.now() / 1000,
    token_type: 'Bearer',
  };
}

export function setTokensInCookies(res: NextApiResponse, tokens: SpotifyTokens) {
  const expiresAt = Date.now() + (tokens.expires_in * 1000);

  res.setHeader('Set-Cookie', [
    `spotify_access_token=${tokens.access_token}; HttpOnly; Secure; SameSite=Lax; Max-Age=${tokens.expires_in}`,
    `spotify_refresh_token=${tokens.refresh_token}; HttpOnly; Secure; SameSite=Lax; Max-Age=${60 * 60 * 24 * 30}`, // 30 days
    `spotify_expires_at=${expiresAt}; HttpOnly; Secure; SameSite=Lax; Max-Age=${tokens.expires_in}`,
  ]);
}

export async function getValidAccessToken(req: NextApiRequest, res: NextApiResponse): Promise<string | null> {
  let tokens = getTokensFromCookies(req);

  if (!tokens) {
    return null;
  }

  // Check if token is expired or will expire in next 5 minutes
  if (tokens.expires_in < 300) {
    const newTokens = await refreshAccessToken(tokens.refresh_token);
    if (newTokens) {
      setTokensInCookies(res, newTokens);
      return newTokens.access_token;
    }
    return null;
  }

  return tokens.access_token;
}