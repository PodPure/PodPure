export interface Ad {
  start: number;
  end: number;
}

export interface Podcast {
  id: string;
  segments: Ad[];
}
