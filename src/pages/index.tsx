import { useRouter } from 'next/router';
import { useEffect } from 'react';

interface IndexProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Index({ theme, toggleTheme }: IndexProps) {
  const router = useRouter();

  useEffect(() => {
    // Check if user is already authenticated
    const token = localStorage.getItem('spotify_access_token');
    if (token) {
      router.push('/dashboard');
    }
  }, [router]);

  const handleLogin = () => {
    window.location.href = '/api/auth/login';
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-spotify-green to-spotify-black">
      <div className="absolute top-4 right-4">
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
      </div>
      <div className="text-center">
        <h1 className="text-6xl font-bold text-white mb-4">Spotify Swiss Knife</h1>
        <p className="text-xl text-spotify-gray mb-8">Advanced playlist management and analytics tools</p>
        <button
          onClick={handleLogin}
          className="bg-spotify-green text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-green-600 transition-colors"
        >
          Log in with Spotify
        </button>
      </div>
    </div>
  );
}