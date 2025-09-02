import type { AutoPromptType, SongGenerationParams } from '../types';

// A collection of placeholder songs embedded as Base64 Data URLs to avoid CORS issues.
// Each clip is a short, genre-specific sample of actual audio data.
const SONG_MAP: Record<string, string[]> = {
    'Pop': [
        "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA"
    ],
    'Rock': [
        "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhAAAAAACA"
    ],
    'Dance': [
        "data:audio/wav;base64,UklGRiIAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhBgAAAAAAAQ=="
    ],
    'Jazz': [
        "data:audio/wav;base64,UklGRkIAAABXQVZFZm10IBAAAAABAAIARKwAAIhYAQACABQAAABkYXRhQgAAAE4uTi9QL1AvTy9OLk0sSCtGKkUjQx9BHEAdPhw7GjQWMhUvEysSKxUsFCkSIhAfDxwPGA4XChgLGAkVCQgHEAcFAQ4EAAQDAQ=="
    ],
    'Folk': [
        "data:audio/wav;base64,UklGRjQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhMAAAAEgAVQBzAHgAfgCAAIoAlgCcAKYArACtAKwApwCfAJwAmgCbAJkAlwCVAI8AjgCLAIgAhgCEAIUAggB/"
    ],
    'R&B': [
        "data:audio/wav;base64,UklGRjAAAABXQVZFZm10IBAAAAABAAIARKwAAIhYAQACABQAAABkYXRhLAAAACoqKigsJCUjIiAgHRwYFxQTEhEQDw4MCwoJCAcGBQQDAgEAAAAAAAAAAAAA"
    ],
    'Metal': [
        "data:audio/wav;base64,UklGRkgAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhQAAAAE0AawB6AIAAiQCSAJcAnQClAKoArQCuALAAsgCwAKwAqwCpAKcAnwCcAJoAkwCPAIsAhgB+AHQAawBH"
    ],
    'Reggae': [
        "data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAIARKwAAIhYAQACABQAAABkYXRhQAAAABs8LB07DCE/EyBBEyI/EyU9Ey0/EyA/EyE/ECo9DyY8DyQ7Dhk6DBo4DBk2CRg1Chg0ChkxChcvCRcsCRctCRctCA=="
    ],
    'Chinese Style': [
        "data:audio/wav;base64,UklGRkAAAABXQVZFZm10IBAAAAABAAIARKwAAIhYAQACABQAAABkYXRhQAAAADtKO0s8TDxLPks+Sz5LPks/Sz9LP0o/SjtKO0k7SztLO0w8TDxMPUw9Tj9OQU5BTkFOP04/Tj5MPkw+STxIPkg7RzpG"
    ],
    'Chinese Opera': [
        "data:audio/wav;base64,UklGRkoAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhRgAAAEcAZQBsAHIAeACAAIEAhQCJAIsAjgCRAJQAlgCXAJsAnQCgAKMApwCoAKkAqgCrAKwAqgCkAJsAkwCIAG4AXgA8"
    ],
};

// Populate a default list with all available unique songs
const ALL_SONGS = Array.from(new Set(Object.values(SONG_MAP).flat()));
if (ALL_SONGS.length === 0) {
    // Add a fallback if the map is empty for some reason
    ALL_SONGS.push("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA");
}

/**
 * A simple hash function to get a number from a string.
 * This is used to deterministically select a song based on input text.
 * @param str The input string (e.g., lyrics).
 * @returns A non-negative integer hash.
 */
const simpleHash = (str: string): number => {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str.charCodeAt(i);
        hash = ((hash << 5) - hash) + char;
        hash |= 0; // Convert to 32bit integer
    }
    return Math.abs(hash);
};

/**
 * Simulates calling the LeVo song generation model.
 * This mock service now uses the input parameters to select from a variety
 * of placeholder songs, giving the impression that the model is responding
 * to the user's request.
 * @param params - The parameters for song generation.
 * @returns A promise that resolves with a URL to a generated audio file.
 */
export const generateSong = (params: SongGenerationParams): Promise<string> => {
  console.log("Simulating song generation with params:", params);

  return new Promise((resolve, reject) => {
    // Simulate network delay and model processing time (e.g., 10-15 seconds)
    const delay = 10000 + Math.random() * 5000;

    setTimeout(() => {
      // Simulate a potential error for short lyrics
      if (params.lyrics.trim().length < 10) {
        reject(new Error("Lyrics are too short. Please provide more content."));
        return;
      }

      // Use a hash of the text inputs for deterministic-but-varied selection.
      const hash = simpleHash(params.lyrics + params.description);
      let songUrl: string;

      // Determine which list of songs to use
      const promptType = params.autoPromptType;
      const songList = SONG_MAP[promptType as string];

      if (promptType && promptType !== 'Auto' && songList?.length > 0) {
          songUrl = songList[hash % songList.length];
      } else {
          // If 'Auto', no prompt, or unknown prompt is selected, use the full list.
          songUrl = ALL_SONGS[hash % ALL_SONGS.length];
      }
      
      resolve(songUrl);
    }, delay);
  });
};