import { useState, useEffect, useRef, useCallback } from "react";
import { loadAlbums, type Album } from "@/data/albums2025";

const MAX_RESULTS = 50;
const DEBOUNCE_MS = 150;

export function useAlbumSearch(query: string, excludeLabels: string[]) {
  const [results, setResults] = useState<Album[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const albumsRef = useRef<Album[] | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>();

  // Pre-load albums on mount
  useEffect(() => {
    loadAlbums().then((albums) => {
      albumsRef.current = albums;
    });
  }, []);

  const search = useCallback(
    (q: string) => {
      if (!q.trim()) {
        setResults([]);
        return;
      }

      const albums = albumsRef.current;
      if (!albums) {
        setIsLoading(true);
        loadAlbums().then((loaded) => {
          albumsRef.current = loaded;
          search(q);
          setIsLoading(false);
        });
        return;
      }

      const lower = q.toLowerCase();
      const matched: Album[] = [];

      for (let i = 0; i < albums.length && matched.length < MAX_RESULTS; i++) {
        const album = albums[i];
        if (
          !excludeLabels.includes(album.label) &&
          (album.artist.toLowerCase().includes(lower) ||
            album.title.toLowerCase().includes(lower))
        ) {
          matched.push(album);
        }
      }

      setResults(matched);
      setIsLoading(false);
    },
    [excludeLabels]
  );

  useEffect(() => {
    clearTimeout(timerRef.current);
    if (!query.trim()) {
      setResults([]);
      return;
    }
    setIsLoading(true);
    timerRef.current = setTimeout(() => search(query), DEBOUNCE_MS);
    return () => clearTimeout(timerRef.current);
  }, [query, search]);

  return { results, isLoading };
}
