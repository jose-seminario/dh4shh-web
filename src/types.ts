export type EpisodeStatus = 'available' | 'upcoming';
export type EpisodeAccent = 'orange' | 'cobalt' | 'green';
export type MascotMood = 'confident' | 'focused' | 'happy' | 'angry' | 'panic' | 'facepalm';

export interface Episode {
  id: string;
  episodeNumber: string;
  codeName: string;
  title: string;
  summary: string;
  status: EpisodeStatus;
  version: string;
  platform: string;
  accent: EpisodeAccent;
  mascot: MascotMood;
  downloadLabel: string;
  downloadUrl: string;
  downloadFilename: string;
  secondaryDownloadLabel?: string;
  secondaryDownloadUrl?: string;
  secondaryDownloadFilename?: string;
  webLabel?: string;
  webUrl?: string;
  repoUrl: string;
  releaseUrl: string;
  steps: string[];
  safetyNote: string;
}
