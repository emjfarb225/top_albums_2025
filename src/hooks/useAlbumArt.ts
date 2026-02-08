import { useState, useEffect } from "react";

const artCache = new Map<string, string | null>();

/**
 * Fetches album cover art from the iTunes Search API.
 * Returns a URL string or null if not found.
 */
export function useAlbumArt(artist: string, title: string): string | null {
  const cacheKey = `${artist}::${title}`;
  const [artUrl, setArtUrl] = useState<string | null>(artCache.get(cacheKey) ?? null);

  useEffect(() => {
    if (artCache.has(cacheKey)) {
      setArtUrl(artCache.get(cacheKey) ?? null);
      return;
    }

    let cancelled = false;

    const fetchArt = async () => {
      try {
        const query = encodeURIComponent(`${artist} ${title}`);
        const res = await fetch(
          `https://itunes.apple.com/search?term=${query}&media=music&entity=album&limit=1`
        );
        const data = await res.json();

        if (!cancelled && data.results?.[0]?.artworkUrl100) {
          // Get higher resolution artwork (600x600)
          const url = data.results[0].artworkUrl100.replace("100x100", "600x600");
          artCache.set(cacheKey, url);
          setArtUrl(url);
        } else {
          artCache.set(cacheKey, null);
        }
      } catch {
        artCache.set(cacheKey, null);
      }
    };

    fetchArt();

    return () => {
      cancelled = true;
    };
  }, [artist, title, cacheKey]);

  return artUrl;
}
