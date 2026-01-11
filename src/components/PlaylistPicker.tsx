import { useState } from 'react';

interface Playlist {
  id: string;
  name: string;
  tracks: { total: number };
  images: { url: string }[];
}

interface PlaylistPickerProps {
  playlists: Playlist[];
  selectedPlaylists: string[];
  setSelectedPlaylists: (ids: string[]) => void;
}

export default function PlaylistPicker({
  playlists,
  selectedPlaylists,
  setSelectedPlaylists,
}: PlaylistPickerProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPlaylists = playlists.filter(playlist =>
    playlist.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelectAll = () => {
    setSelectedPlaylists(filteredPlaylists.map(p => p.id));
  };

  const handleClear = () => {
    setSelectedPlaylists([]);
  };

  const handleToggle = (id: string) => {
    if (selectedPlaylists.includes(id)) {
      setSelectedPlaylists(selectedPlaylists.filter(pid => pid !== id));
    } else {
      setSelectedPlaylists([...selectedPlaylists, id]);
    }
  };

  return (
    <div className="bg-bg-secondary rounded-lg p-6">
      <h2 className="text-xl font-semibold mb-4">Select Playlists</h2>
      <div className="mb-4">
        <input
          type="text"
          placeholder="Search playlists..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full px-3 py-2 bg-bg-primary border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-spotify-green"
        />
      </div>
      <div className="flex space-x-2 mb-4">
        <button
          onClick={handleSelectAll}
          className="px-3 py-1 bg-spotify-green text-white rounded text-sm hover:bg-green-600 transition-colors"
        >
          Select All
        </button>
        <button
          onClick={handleClear}
          className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600 transition-colors"
        >
          Clear
        </button>
      </div>
      <div className="max-h-96 overflow-y-auto space-y-2">
        {filteredPlaylists.map((playlist) => (
          <div
            key={playlist.id}
            className={`flex items-center space-x-3 p-3 rounded cursor-pointer transition-colors ${
              selectedPlaylists.includes(playlist.id)
                ? 'bg-spotify-green/20 border border-spotify-green'
                : 'bg-bg-primary hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
            onClick={() => handleToggle(playlist.id)}
          >
            <input
              type="checkbox"
              checked={selectedPlaylists.includes(playlist.id)}
              onChange={() => handleToggle(playlist.id)}
              className="w-4 h-4 text-spotify-green bg-gray-100 border-gray-300 rounded focus:ring-spotify-green"
            />
            {playlist.images?.[0] && (
              <img
                src={playlist.images[0].url}
                alt={playlist.name}
                className="w-12 h-12 rounded"
              />
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{playlist.name}</p>
              <p className="text-xs text-text-secondary">{playlist.tracks.total} tracks</p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 text-sm text-text-secondary">
        {selectedPlaylists.length} of {filteredPlaylists.length} selected
      </div>
    </div>
  );
}