import { Song } from './types';

export const SONGS: Song[] = [
  {
    id: '1',
    title: 'Neon Pulse',
    artist: 'Digital Voyager',
    coverUrl: 'https://picsum.photos/seed/neon1/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    color: '#06b6d4', // Cyan
  },
  {
    id: '2',
    title: 'Cyber Drift',
    artist: 'Synth Archer',
    coverUrl: 'https://picsum.photos/seed/neon2/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    color: '#d946ef', // Magenta
  },
  {
    id: '3',
    title: 'Electric Rain',
    artist: 'Vapor Wave',
    coverUrl: 'https://picsum.photos/seed/neon3/400/400',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    color: '#84cc16', // Lime
  },
];

export const GRID_SIZE = 20;
export const INITIAL_SPEED = 150;
export const SPEED_INCREMENT = 2;
export const MIN_SPEED = 50;
