import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Calendar, Music, MessageSquare, Headphones } from "lucide-react";
import NavHeader from "@/components/NavHeader";
import AlbumCover from "@/components/AlbumCover";
import { type Submission, type AlbumWithExtras } from "@/types/submission";
import { useSubmissions } from "@/hooks/useSubmissions";

const AlbumRow = ({ album, rank }: { album: AlbumWithExtras; rank: number }) => {
  const hasExtras = album.blurb || album.favoriteSong;

  return (
    <div className="rounded-md px-2 py-2">
      <div className="flex items-start gap-3">
        <span className="rank-badge mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px]">
          {rank}
        </span>

        <AlbumCover artist={album.artist} title={album.title} size="md" />

        <div className="min-w-0 flex-1">
          <p className="font-body text-sm font-medium text-foreground leading-tight">
            {album.artist}
          </p>
          <p className="font-body text-sm italic text-muted-foreground leading-tight">
            {album.title}
          </p>

          {hasExtras && (
            <div className="mt-2 space-y-1.5">
              {album.blurb && (
                <div className="flex items-start gap-1.5">
                  <MessageSquare className="mt-0.5 h-3 w-3 shrink-0 text-primary/60" />
                  <p className="font-body text-xs text-secondary-foreground leading-relaxed">
                    "{album.blurb}"
                  </p>
                </div>
              )}
              {album.favoriteSong && (
                <div className="flex items-center gap-1.5">
                  <Headphones className="h-3 w-3 shrink-0 text-primary/60" />
                  <p className="font-body text-[11px] text-muted-foreground">
                    Rec'd track: <span className="text-foreground font-medium">{album.favoriteSong}</span>
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SubmissionCard = ({ submission, index }: { submission: Submission; index: number }) => {
  const [expanded, setExpanded] = useState(false);

  const previewAlbums = submission.albums.slice(0, 3);
  const remaining = submission.albums.length - 3;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.4 }}
      className="retro-border rounded-lg bg-card overflow-hidden"
    >
      {/* Card header */}
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center justify-between px-4 py-4 text-left transition-colors hover:bg-secondary/50 sm:px-5"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/15">
            <span className="font-display text-sm text-primary">
              {submission.name.charAt(0)}
            </span>
          </div>
          <div className="min-w-0">
            <h3 className="truncate font-display text-lg text-foreground">
              {submission.name}
            </h3>
            <div className="flex items-center gap-3 font-body text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <Music className="h-3 w-3" />
                {submission.albums.length} albums
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="h-3 w-3" />
                {new Date(submission.submittedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Preview art stack */}
          <div className="hidden sm:flex items-center -space-x-2">
            {previewAlbums.map((album) => (
              <div key={album.label} className="ring-2 ring-card rounded overflow-hidden">
                <AlbumCover artist={album.artist} title={album.title} size="sm" />
              </div>
            ))}
            {remaining > 0 && (
              <span className="ml-3 rounded-full bg-secondary px-2 py-0.5 font-body text-[10px] text-muted-foreground">
                +{remaining}
              </span>
            )}
          </div>

          {expanded ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Expanded album list */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-4 py-3 sm:px-5">
              <div className="space-y-1">
                {submission.albums.map((album, i) => (
                  <motion.div
                    key={album.label}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.03 }}
                  >
                    <AlbumRow album={album} rank={i + 1} />
                    {i < submission.albums.length - 1 && (
                      <div className="ml-11 border-b border-border/50 my-1" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Gallery = () => {
  const { submissions, loading } = useSubmissions();

  return (
    <div className="min-h-screen bg-background paper-texture">
      <NavHeader />

      {/* Header */}
      <section className="px-4 pt-10 pb-6 sm:pt-14">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="mb-2 font-display text-4xl text-foreground sm:text-5xl">
              Community <span className="text-gradient-retro italic">Picks</span>
            </h1>
            <p className="font-body text-sm text-muted-foreground">
              Browse what everyone's been spinning in 2025
            </p>
            <div className="mt-4 flex items-center justify-center gap-4 font-body text-xs text-muted-foreground">
              <span className="rounded-full bg-secondary px-3 py-1">
                {submissions.length} submissions
              </span>
              <span className="rounded-full bg-secondary px-3 py-1">
                {submissions.reduce((acc, s) => acc + s.albums.length, 0)} total picks
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Submissions list */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-2xl space-y-3">
          {loading ? (
            <p className="text-center font-body text-sm text-muted-foreground py-10">Loading submissions…</p>
          ) : submissions.length === 0 ? (
            <p className="text-center font-body text-sm text-muted-foreground py-10">No submissions yet — be the first!</p>
          ) : (
            submissions.map((submission, i) => (
              <SubmissionCard key={submission.id} submission={submission} index={i} />
            ))
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border px-4 py-6 text-center">
        <p className="font-body text-[10px] uppercase tracking-widest text-muted-foreground">
          © 2026 · built by Emma Farber; emjfarb@gmail.com
        </p>
      </footer>
    </div>
  );
};

export default Gallery;
