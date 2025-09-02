
export enum OutputType {
  Full = 'full',
  BGM = 'bgm',
  Vocal = 'vocal',
  Separate = 'separate',
}

export const AUTO_PROMPT_TYPES = ['Pop', 'R&B', 'Dance', 'Jazz', 'Folk', 'Rock', 'Chinese Style', 'Metal', 'Reggae', 'Chinese Opera', 'Auto'] as const;

export type AutoPromptType = typeof AUTO_PROMPT_TYPES[number];

export interface SongGenerationParams {
  lyrics: string;
  description: string;
  promptAudio: File | null;
  autoPromptType: AutoPromptType | '';
  outputType: OutputType;
}
