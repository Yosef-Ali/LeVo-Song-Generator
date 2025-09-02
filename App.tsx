
import React, { useState } from 'react';
import Header from './components/Header';
import SongForm from './components/SongForm';
import Loader from './components/Loader';
import AudioPlayer from './components/AudioPlayer';
import { generateSong } from './services/levoService';
import type { SongGenerationParams } from './types';

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedSongUrl, setGeneratedSongUrl] = useState<string | null>(null);

  const handleGenerateSong = async (params: SongGenerationParams) => {
    setIsLoading(true);
    setError(null);
    setGeneratedSongUrl(null);
    try {
      const songUrl = await generateSong(params);
      setGeneratedSongUrl(songUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 font-sans antialiased">
      {isLoading && <Loader />}
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Header />
        <main className="mt-8">
          <div className="bg-gray-800/50 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-700">
            <SongForm onSubmit={handleGenerateSong} isLoading={isLoading} />
            {error && (
              <div className="mt-6 p-4 bg-red-900/50 border border-red-700 text-red-300 rounded-lg text-center">
                <p><strong>Generation Failed:</strong> {error}</p>
              </div>
            )}
            {generatedSongUrl && !isLoading && (
               <AudioPlayer songUrl={generatedSongUrl} />
            )}
          </div>
          <footer className="text-center text-gray-500 mt-8 text-sm">
            <p>Powered by a simulation of Tencent AI Lab's LeVo Model.</p>
            <p>This interface is for demonstration purposes only.</p>
          </footer>
        </main>
      </div>
    </div>
  );
};

export default App;
