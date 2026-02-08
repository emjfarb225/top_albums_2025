export interface Album {
  artist: string;
  title: string;
  label: string; // "Artist — Album"
  isCustom?: boolean;
}

let cachedAlbums: Album[] | null = null;
let loadingPromise: Promise<Album[]> | null = null;

function parseCSVLine(line: string): string[] {
  const result: string[] = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === "," && !inQuotes) {
      result.push(current.trim());
      current = "";
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

export async function loadAlbums(): Promise<Album[]> {
  if (cachedAlbums) return cachedAlbums;
  if (loadingPromise) return loadingPromise;

  loadingPromise = fetch("/data/albums2025.csv")
    .then((res) => res.text())
    .then((text) => {
      const lines = text.split("\n");
      const albums: Album[] = [];

      // Skip header row, parse each line
      for (let i = 1; i < lines.length; i++) {
        const line = lines[i].trim();
        if (!line) continue;

        const cols = parseCSVLine(line);
        const albumName = cols[0];
        const artistName = cols[1];

        if (albumName && artistName) {
          albums.push({
            artist: artistName,
            title: albumName,
            label: `${artistName} — ${albumName}`,
          });
        }
      }

      cachedAlbums = albums;
      return albums;
    });

  return loadingPromise;
}

export function createCustomAlbum(input: string): Album {
  // Try to parse "Artist — Album" format
  const separator = input.indexOf(" — ");
  if (separator > 0) {
    return {
      artist: input.slice(0, separator).trim(),
      title: input.slice(separator + 3).trim(),
      label: input,
      isCustom: true,
    };
  }

  return {
    artist: "",
    title: input.trim(),
    label: input.trim(),
    isCustom: true,
  };
}
