import { NextApiRequest, NextApiResponse } from 'next';
import { getValidAccessToken } from '@/lib/auth';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const accessToken = await getValidAccessToken(req, res);
    if (!accessToken) {
      return res.status(401).json({ error: 'No valid access token' });
    }

    res.json({ access_token: accessToken });
  } catch (error) {
    console.error('Token refresh error:', error);
    res.status(500).json({ error: 'Failed to refresh token' });
  }
}