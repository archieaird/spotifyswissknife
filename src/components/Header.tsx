import ThemeToggle from './ThemeToggle';

interface HeaderProps {
  user: any;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export default function Header({ user, theme, toggleTheme }: HeaderProps) {
  const handleLogout = () => {
    localStorage.removeItem('spotify_access_token');
    window.location.href = '/';
  };

  return (
    <header className="bg-bg-secondary border-b border-gray-200 dark:border-gray-700 px-4 py-3">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className="text-2xl font-bold text-spotify-green">Spotify Swiss Knife</h1>
        <div className="flex items-center space-x-4">
          {user && (
            <div className="flex items-center space-x-2">
              {user.images?.[0] && (
                <img
                  src={user.images[0].url}
                  alt={user.display_name}
                  className="w-8 h-8 rounded-full"
                />
              )}
              <span className="text-sm">{user.display_name}</span>
            </div>
          )}
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}