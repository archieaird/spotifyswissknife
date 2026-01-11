import { NextApiRequest, NextApiResponse } from 'next';
import { createSpotifyClient, getAllPlaylistTracks } from '@/lib/spotifyClient';
import { rateLimitSafeRequest, batchProcess } from '@/lib/rateLimitSafe';
import { createJob, updateJob } from '@/lib/jobs';

interface ShuffleRequest {
  playlistId: string;
  createCopy?: boolean;
  copyName?: string;
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { playlistId, createCopy = false, copyName }: ShuffleRequest = req.body;

  if (!playlistId) {
    return res.status(400).json({ error: 'Playlist ID is required' });
  }

  const jobId = createJob('shuffle');
  updateJob(jobId, { status: 'running', message: 'Fetching playlist tracks...' });

  try {
    const result = await rateLimitSafeRequest(req, res, async (accessToken) => {
      const client = createSpotifyClient(accessToken);

      // Get playlist info
      const playlist = await client.getPlaylist(playlistId);
      const playlistName = playlist.body.name;

      // Get all tracks
      updateJob(jobId, { progress: 10, message: 'Fetching all tracks...' });
      const tracks = await getAllPlaylistTracks(client, playlistId);

      if (tracks.length === 0) {
        throw new Error('Playlist is empty');
      }

      // Shuffle tracks
      updateJob(jobId, { progress: 30, message: 'Shuffling tracks...' });
      const shuffledTracks = [...tracks].sort(() => Math.random() - 0.5);

      let targetPlaylistId = playlistId;

      if (createCopy) {
        // Create new playlist
        updateJob(jobId, { progress: 40, message: 'Creating shuffled copy...' });
        const newPlaylist = await client.createPlaylist(
          copyName || `${playlistName} (Shuffled)`,
          { public: playlist.body.public ?? false, description: `Shuffled version of ${playlistName}` }
        );
        targetPlaylistId = newPlaylist.body.id;
      } else {
        // Clear existing playlist
        updateJob(jobId, { progress: 40, message: 'Clearing playlist...' });
        await client.replaceTracksInPlaylist(targetPlaylistId, []);
      }

      // Add shuffled tracks in batches
      updateJob(jobId, { progress: 60, message: 'Adding shuffled tracks...' });
      const trackUris = shuffledTracks.map(track => `spotify:track:${track.id}`);

      await batchProcess(
        trackUris,
        async (batch) => {
          await client.addTracksToPlaylist(targetPlaylistId, batch);
          return batch;
        },
        100
      );

      updateJob(jobId, { progress: 100, status: 'completed', message: 'Shuffle completed!' });

      return {
        jobId,
        playlistId: targetPlaylistId,
        trackCount: tracks.length,
        created: createCopy,
      };
    });

    if (result) {
      res.json(result);
    }
  } catch (error: any) {
    updateJob(jobId, { status: 'failed', message: error.message });
    res.status(500).json({ error: error.message, jobId });
  }
}