import type { Album } from "@/data/albums2025";

export interface AlbumWithExtras extends Album {
  blurb?: string;
  favoriteSong?: string;
}

export interface Submission {
  id: string;
  name: string;
  albums: AlbumWithExtras[];
  submittedAt: string;
}
