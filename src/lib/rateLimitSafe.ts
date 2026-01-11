import { NextApiRequest, NextApiResponse } from 'next';
import { getValidAccessToken } from '@/lib/auth';

interface RateLimitSafeOptions {
  maxRetries?: number;
  baseDelay?: number;
}

export async function rateLimitSafeRequest<T>(
  req: NextApiRequest,
  res: NextApiResponse,
  requestFn: (accessToken: string) => Promise<T>,
  options: RateLimitSafeOptions = {}
): Promise<T | null> {
  const { maxRetries = 3, baseDelay = 1000 } = options;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const accessToken = await getValidAccessToken(req, res);
      if (!accessToken) {
        res.status(401).json({ error: 'No valid access token' });
        return null;
      }

      const result = await requestFn(accessToken);
      return result;
    } catch (error: any) {
      if (error.statusCode === 429) {
        // Rate limited
        const retryAfter = error.headers?.['retry-after'] || Math.pow(2, attempt) * baseDelay;
        if (attempt < maxRetries) {
          await new Promise(resolve => setTimeout(resolve, retryAfter));
          continue;
        }
      }

      if (error.statusCode === 401) {
        // Token expired, try refresh
        continue;
      }

      throw error;
    }
  }

  return null;
}

export async function batchProcess<T, R>(
  items: T[],
  processor: (batch: T[]) => Promise<R[]>,
  batchSize: number = 100
): Promise<R[]> {
  const results: R[] = [];

  for (let i = 0; i < items.length; i += batchSize) {
    const batch = items.slice(i, i + batchSize);
    const batchResults = await processor(batch);
    results.push(...batchResults);
  }

  return results;
}