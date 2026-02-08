import { useState, useRef, useEffect } from "react";
import { Reorder, useDragControls, AnimatePresence, motion } from "framer-motion";
import { createCustomAlbum, type Album } from "@/data/albums2025";
import { useAlbumSearch } from "@/hooks/useAlbumSearch";
import { Disc3, X, Plus, Loader2, GripVertical } from "lucide-react";

interface Slot {
  id: string;
  album: Album | null;
}

interface AlbumPickerProps {
  slot: Slot;
  rank: number;
  onChange: (album: Album | null) => void;
  excludeLabels: string[];
}

const AlbumPicker = ({ slot, rank, onChange, excludeLabels }: AlbumPickerProps) => {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightIndex, setHighlightIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();

  const value = slot.album;
  const { results: filtered, isLoading } = useAlbumSearch(query, excludeLabels);

  useEffect(() => {
    setHighlightIndex(0);
  }, [query, filtered]);

  // Scroll highlighted item into view
  useEffect(() => {
    if (isOpen && listRef.current) {
      const item = listRef.current.children[highlightIndex] as HTMLElement | undefined;
      item?.scrollIntoView({ block: "nearest" });
    }
  }, [highlightIndex, isOpen]);

  // Total items = filtered results + custom entry option (when query has text)
  const hasCustomOption = query.trim().length > 0;
  const totalItems = filtered.length + (hasCustomOption ? 1 : 0);

  const selectAlbum = (album: Album) => {
    onChange(album);
    setQuery("");
    setIsOpen(false);
    inputRef.current?.blur();
  };

  const selectCustom = () => {
    if (query.trim()) {
      selectAlbum(createCustomAlbum(query.trim()));
    }
  };

  const clearSelection = () => {
    onChange(null);
    setQuery("");
    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === "ArrowDown" || e.key === "Enter") {
        setIsOpen(true);
        e.preventDefault();
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightIndex((i) => Math.min(i + 1, totalItems - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightIndex((i) => Math.max(i - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (highlightIndex < filtered.length) {
          selectAlbum(filtered[highlightIndex]);
        } else if (hasCustomOption) {
          selectCustom();
        }
        break;
      case "Escape":
        setIsOpen(false);
        inputRef.current?.blur();
        break;
    }
  };

  return (
    <Reorder.Item
      value={slot}
      dragListener={false}
      dragControls={dragControls}
      className="group relative flex items-center gap-2 sm:gap-3"
      whileDrag={{ scale: 1.02, zIndex: 50 }}
    >
      {/* Drag handle */}
      <button
        type="button"
        className="touch-none shrink-0 cursor-grab rounded p-0.5 text-muted-foreground/40 transition-colors hover:text-muted-foreground active:cursor-grabbing"
        onPointerDown={(e) => dragControls.start(e)}
        tabIndex={-1}
        aria-label="Drag to reorder"
      >
        <GripVertical className="h-4 w-4 sm:h-5 sm:w-5" />
      </button>

      {/* Rank badge */}
      <div className="rank-badge flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm sm:h-10 sm:w-10 sm:text-base">
        {rank}
      </div>

      {/* Input / Selected */}
      <div className="relative flex-1">
        {value ? (
          <div className="retro-border flex items-center gap-2 rounded-md bg-secondary px-3 py-2.5">
            <Disc3 className="h-4 w-4 shrink-0 text-primary" />
            <span className="flex-1 truncate font-body text-sm text-foreground">
              {value.label}
              {value.isCustom && (
                <span className="ml-1.5 text-[10px] uppercase tracking-wider text-muted-foreground">
                  (custom)
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={clearSelection}
              className="shrink-0 rounded p-0.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => setIsOpen(true)}
              onBlur={() => setTimeout(() => setIsOpen(false), 200)}
              onKeyDown={handleKeyDown}
              placeholder="Search or type an album..."
              maxLength={200}
              className="retro-border w-full rounded-md bg-secondary px-3 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            />
            {isLoading && (
              <Loader2 className="absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 animate-spin text-muted-foreground" />
            )}
          </div>
        )}

        {/* Dropdown */}
        <AnimatePresence>
          {isOpen && !value && (filtered.length > 0 || hasCustomOption) && (
            <motion.div
              ref={listRef}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 right-0 top-full z-50 mt-1 max-h-48 overflow-y-auto rounded-md border border-border bg-popover shadow-lg"
            >
              {filtered.map((album, i) => (
                <button
                  key={album.label}
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectAlbum(album);
                  }}
                  onMouseEnter={() => setHighlightIndex(i)}
                  className={`flex w-full items-center gap-2 px-3 py-2 text-left font-body text-sm transition-colors ${
                    i === highlightIndex
                      ? "bg-primary/15 text-foreground"
                      : "text-secondary-foreground hover:bg-secondary"
                  }`}
                >
                  <Disc3 className="h-3.5 w-3.5 shrink-0 text-primary opacity-60" />
                  <span className="truncate">
                    <span className="font-medium">{album.artist}</span>
                    <span className="text-muted-foreground"> — </span>
                    <span className="italic">{album.title}</span>
                  </span>
                </button>
              ))}

              {/* Custom entry option */}
              {hasCustomOption && (
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    selectCustom();
                  }}
                  onMouseEnter={() => setHighlightIndex(filtered.length)}
                  className={`flex w-full items-center gap-2 border-t border-border px-3 py-2 text-left font-body text-sm transition-colors ${
                    highlightIndex === filtered.length
                      ? "bg-primary/15 text-foreground"
                      : "text-secondary-foreground hover:bg-secondary"
                  }`}
                >
                  <Plus className="h-3.5 w-3.5 shrink-0 text-primary opacity-60" />
                  <span className="truncate">
                    Add "<span className="font-medium">{query.trim()}</span>" as custom entry
                  </span>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reorder.Item>
  );
};

export default AlbumPicker;
