
import { OutputType } from './types';

export const OUTPUT_TYPE_OPTIONS: { value: OutputType; label: string }[] = [
    { value: OutputType.Full, label: 'Full Song (Vocal + Accompaniment)' },
    { value: OutputType.BGM, label: 'Pure Music (Accompaniment Only)' },
    { value: OutputType.Vocal, label: 'Vocal Only (A cappella)' },
    { value: OutputType.Separate, label: 'Separated Vocal & Accompaniment' },
];

export const LOADING_MESSAGES: string[] = [
    "Tuning the instruments...",
    "Warming up the vocalist...",
    "Composing the melody...",
    "Harmonizing the chords...",
    "Mixing the tracks...",
    "Writing the sheet music...",
    "Aligning lyrics with rhythm...",
    "Adding the final touches...",
    "Polishing the final mix...",
    "Rendering the audio file..."
];
