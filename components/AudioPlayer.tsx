import React from 'react';

interface AudioPlayerProps {
  songUrl: string;
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ songUrl }) => {
  return (
    <div className="mt-8 pt-6 border-t border-gray-700">
        <h2 className="text-2xl font-semibold text-center mb-4 text-gray-200">Your Masterpiece is Ready!</h2>
        <audio
            controls
            src={songUrl}
            className="w-full rounded-lg"
            preload="auto"
            autoPlay
        >
            Your browser does not support the audio element.
        </audio>
    </div>
  );
};

export default AudioPlayer;
