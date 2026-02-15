import { Podcast } from '../types/type';

export const podcasts: Podcast[] = [
  {
    id: '1',
    segments: [
      { start: 0, end: 35 },
      { start: 124.5, end: 189 },
    ],
  },
  {
    id: '2',
    segments: [
      { start: 0, end: 28.7 },
    ],
  },
  {
    id: '3',
    segments: [
      { start: 2700, end: 2755 },
    ],
  },
];

const podcastMap = new Map<string, Podcast>(
  podcasts.map((p) => [p.id, p])
);

export function getPodcastById(id: string): Podcast | undefined {
  return podcastMap.get(id);
}
