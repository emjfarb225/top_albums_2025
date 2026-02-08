import { Disc3 } from "lucide-react";
import { useAlbumArt } from "@/hooks/useAlbumArt";

interface AlbumCoverProps {
  artist: string;
  title: string;
  size?: "sm" | "md";
}

const AlbumCover = ({ artist, title, size = "sm" }: AlbumCoverProps) => {
  const artUrl = useAlbumArt(artist, title);

  const sizeClasses = size === "md" ? "h-14 w-14" : "h-10 w-10";

  if (artUrl) {
    return (
      <img
        src={artUrl}
        alt={`${artist} — ${title}`}
        className={`${sizeClasses} shrink-0 rounded object-cover shadow-md`}
        loading="lazy"
      />
    );
  }

  // Fallback: vinyl icon placeholder
  return (
    <div
      className={`${sizeClasses} shrink-0 rounded bg-secondary flex items-center justify-center`}
    >
      <Disc3 className="h-1/2 w-1/2 text-muted-foreground opacity-40" />
    </div>
  );
};

export default AlbumCover;
