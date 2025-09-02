
import React from 'react';
import { MusicIcon } from './icons/MusicIcon';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4 text-purple-400">
        <MusicIcon className="w-10 h-10" />
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          LeVo Song Generator
        </h1>
        <MusicIcon className="w-10 h-10" />
      </div>
      <p className="mt-4 text-lg text-gray-400">
        Turn your words into music. Generate high-quality songs with AI.
      </p>
    </header>
  );
};

export default Header;
