
import React, { useState, useRef, useCallback } from 'react';
import { AUTO_PROMPT_TYPES, OutputType } from '../types';
import type { SongGenerationParams, AutoPromptType } from '../types';
import { OUTPUT_TYPE_OPTIONS } from '../constants';
import { UploadIcon } from './icons/UploadIcon';

interface SongFormProps {
  onSubmit: (params: SongGenerationParams) => void;
  isLoading: boolean;
}

const MIN_LYRICS_LENGTH = 10;

const SongForm: React.FC<SongFormProps> = ({ onSubmit, isLoading }) => {
  const [lyrics, setLyrics] = useState<string>('');
  const [lyricsError, setLyricsError] = useState<string | null>(null);
  const [description, setDescription] = useState<string>('');
  const [promptAudio, setPromptAudio] = useState<File | null>(null);
  const [autoPromptType, setAutoPromptType] = useState<AutoPromptType | ''>('');
  const [outputType, setOutputType] = useState<OutputType>(OutputType.Full);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleLyricsChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newLyrics = event.target.value;
    setLyrics(newLyrics);
    if (newLyrics.trim().length > 0 && newLyrics.trim().length < MIN_LYRICS_LENGTH) {
      setLyricsError(`Please enter at least ${MIN_LYRICS_LENGTH} characters.`);
    } else {
      setLyricsError(null);
    }
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setPromptAudio(event.target.files[0]);
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (lyrics.trim().length < MIN_LYRICS_LENGTH) {
        setLyricsError(`Please enter at least ${MIN_LYRICS_LENGTH} characters to generate a song.`);
        return;
    }
    onSubmit({
      lyrics,
      description,
      promptAudio,
      autoPromptType,
      outputType,
    });
  };

  const isDescriptionUsed = description.trim().length > 0;
  const isPromptAudioUsed = promptAudio !== null;
  const showConflictWarning = isDescriptionUsed && isPromptAudioUsed;

  const handleRemoveAudio = useCallback(() => {
    setPromptAudio(null);
    if(fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }, []);

  const isSubmitDisabled = isLoading || !lyrics.trim() || !!lyricsError;

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="lyrics" className="block text-sm font-medium text-gray-300 mb-2">Lyrics</label>
        <textarea
          id="lyrics"
          value={lyrics}
          onChange={handleLyricsChange}
          rows={8}
          className={`w-full bg-gray-900 border rounded-lg p-3 text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 placeholder-gray-500 ${lyricsError ? 'border-red-500' : 'border-gray-600'}`}
          placeholder="e.g., [Verse] The stars are bright tonight . [Chorus] And I'm feeling alright ;"
          required
          disabled={isLoading}
          aria-invalid={!!lyricsError}
          aria-describedby="lyrics-error"
        />
        <div className="flex justify-between items-center mt-1 h-5">
            {lyricsError ? (
                <p id="lyrics-error" className="text-sm text-red-400">{lyricsError}</p>
            ) : <div />}
             <p className={`text-xs transition-colors ${lyrics.trim().length < MIN_LYRICS_LENGTH ? 'text-gray-500' : 'text-green-400'}`}>
                {lyrics.trim().length >= MIN_LYRICS_LENGTH 
                    ? (
                        <span className="flex items-center gap-1 font-medium">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>Ready to generate</span>
                        </span>
                    )
                    : `${lyrics.trim().length}/${MIN_LYRICS_LENGTH}`
                }
            </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-300 mb-2">Text Description (Optional)</label>
            <input
            type="text"
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200 placeholder-gray-500"
            placeholder="e.g., female, pop, sad, piano, 125 bpm"
            disabled={isLoading}
            />
        </div>
        <div>
            <label htmlFor="autoPromptType" className="block text-sm font-medium text-gray-300 mb-2">Auto-Prompt Style (Optional)</label>
            <select
            id="autoPromptType"
            value={autoPromptType}
            onChange={(e) => setAutoPromptType(e.target.value as AutoPromptType)}
            className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200"
            disabled={isLoading || isPromptAudioUsed}
            >
            <option value="">None</option>
            {AUTO_PROMPT_TYPES.map(type => (
                <option key={type} value={type}>{type}</option>
            ))}
            </select>
            {isPromptAudioUsed && <p className="text-xs text-gray-500 mt-1">Disabled when reference audio is used.</p>}
        </div>
      </div>
       
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">Reference Audio (Optional)</label>
        <div className="flex items-center space-x-4">
            <button
                type="button"
                onClick={triggerFileSelect}
                disabled={isLoading}
                className="flex items-center gap-2 px-4 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                <UploadIcon className="w-5 h-5"/>
                <span>{promptAudio ? 'Change Audio' : 'Upload Audio'}</span>
            </button>
            <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="audio/*"
                className="hidden"
                disabled={isLoading}
            />
            {promptAudio && (
                <div className="flex items-center gap-2 text-sm text-gray-400">
                    <span className="truncate max-w-xs">{promptAudio.name}</span>
                    <button type="button" onClick={handleRemoveAudio} className="text-red-400 hover:text-red-300 text-xl">&times;</button>
                </div>
            )}
        </div>
        <p className="text-xs text-gray-500 mt-1">Provide a ~10-second audio file for style transfer.</p>
        {showConflictWarning && (
            <div className="mt-2 p-2 bg-yellow-900/50 border border-yellow-700 text-yellow-300 rounded-lg text-xs">
                Warning: Providing both a text description and reference audio may produce unexpected results if they conflict.
            </div>
        )}
      </div>

      <div>
        <label htmlFor="outputType" className="block text-sm font-medium text-gray-300 mb-2">Output Type</label>
        <select
          id="outputType"
          value={outputType}
          onChange={(e) => setOutputType(e.target.value as OutputType)}
          className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 text-gray-200 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition duration-200"
          disabled={isLoading}
        >
          {OUTPUT_TYPE_OPTIONS.map(option => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </div>

      <button
        type="submit"
        disabled={isSubmitDisabled}
        className="w-full flex justify-center items-center py-4 px-6 border border-transparent rounded-lg shadow-lg text-lg font-semibold text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 transition-all duration-300 ease-in-out disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
      >
        {isLoading ? 'Generating Your Song...' : 'Generate Song'}
      </button>
    </form>
  );
};

export default SongForm;
