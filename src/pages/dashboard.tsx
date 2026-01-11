import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Header from '@/components/Header';
import PlaylistPicker from '@/components/PlaylistPicker';
import UtilityCard from '@/components/UtilityCard';

interface DashboardProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

interface Playlist {
  id: string;
  name: string;
  tracks: { total: number };
  images: { url: string }[];
}

export default function Dashboard({ theme, toggleTheme }: DashboardProps) {
  const router = useRouter();
  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [selectedPlaylists, setSelectedPlaylists] = useState<string[]>([]);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchUserData = async (token: string) => {
    try {
      const [userRes, playlistsRes] = await Promise.all([
        fetch('https://api.spotify.com/v1/me', {
          headers: { Authorization: `Bearer ${token}` },
        }),
        fetch('https://api.spotify.com/v1/me/playlists?limit=50', {
          headers: { Authorization: `Bearer ${token}` },
        }),
      ]);

      if (userRes.ok && playlistsRes.ok) {
        const userData = await userRes.json();
        const playlistsData = await playlistsRes.json();
        setUser(userData);
        setPlaylists(playlistsData.items);
      } else {
        // Token expired, redirect to login
        localStorage.removeItem('spotify_access_token');
        router.push('/');
      }
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const token = localStorage.getItem('spotify_access_token');
    if (!token) {
      router.push('/');
      return;
    }

    fetchUserData(token);
  }, [router, fetchUserData]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-spotify-green"></div>
      </div>
    );
  }

  return (
    <div>
      <Header user={user} theme={theme} toggleTheme={toggleTheme} />
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <PlaylistPicker
              playlists={playlists}
              selectedPlaylists={selectedPlaylists}
              setSelectedPlaylists={setSelectedPlaylists}
            />
          </div>
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <UtilityCard
                title="Shuffle Playlist"
                description="Shuffle tracks in a playlist or create a shuffled copy"
                icon="🔀"
                onClick={() => {/* TODO */}}
              />
              <UtilityCard
                title="Smart Sampler"
                description="Sample random tracks from multiple playlists"
                icon="🎲"
                onClick={() => {/* TODO */}}
              />
              <UtilityCard
                title="Deduplicate"
                description="Remove duplicate tracks from playlist"
                icon="🧹"
                onClick={() => {/* TODO */}}
              />
              <UtilityCard
                title="Sort Playlist"
                description="Sort tracks by various criteria"
                icon="📊"
                onClick={() => {/* TODO */}}
              />
              <UtilityCard
                title="Bulk Operations"
                description="Add/remove tracks across playlists"
                icon="⚡"
                onClick={() => {/* TODO */}}
              />
              <UtilityCard
                title="Export Liked Songs"
                description="Create playlist from saved tracks"
                icon="❤️"
                onClick={() => {/* TODO */}}
              />
              <UtilityCard
                title="Clone Playlist"
                description="Duplicate a playlist with all tracks"
                icon="📋"
                onClick={() => {/* TODO */}}
              />
              <UtilityCard
                title="Analyze Playlist"
                description="Generate detailed statistics"
                icon="📈"
                onClick={() => {/* TODO */}}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}