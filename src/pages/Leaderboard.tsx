import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, ChevronDown, ChevronUp, MessageSquare, Headphones, Users, Hash, TrendingUp } from "lucide-react";
import NavHeader from "@/components/NavHeader";
import AlbumCover from "@/components/AlbumCover";
import { useSubmissions } from "@/hooks/useSubmissions";
import type { Submission } from "@/types/submission";

// F1-style points: 1st = 25, 2nd = 18, 3rd = 15, …, 10th = 1
const F1_POINTS = [25, 18, 15, 12, 10, 8, 6, 4, 2, 1] as const;

interface LeaderboardAlbum {
  artist: string;
  title: string;
  label: string;
  points: number;
  votes: number;
  avgRank: number;
  voters: { name: string; rank: number; points: number }[];
  blurbs: { name: string; text: string }[];
  songs: { name: string; track: string }[];
}

function buildLeaderboard(submissions: Submission[]): LeaderboardAlbum[] {
  const map = new Map<string, LeaderboardAlbum>();

  for (const sub of submissions) {
    for (let i = 0; i < sub.albums.length; i++) {
      const album = sub.albums[i];
      const rank = i + 1;
      const pts = i < F1_POINTS.length ? F1_POINTS[i] : 0;
      const key = `${album.artist}::${album.title}`;
      let entry = map.get(key);

      if (!entry) {
        entry = {
          artist: album.artist,
          title: album.title,
          label: album.label,
          points: 0,
          votes: 0,
          avgRank: 0,
          voters: [],
          blurbs: [],
          songs: [],
        };
        map.set(key, entry);
      }

      entry.points += pts;
      entry.votes++;
      entry.voters.push({ name: sub.name, rank, points: pts });

      if (album.blurb) {
        entry.blurbs.push({ name: sub.name, text: album.blurb });
      }
      if (album.favoriteSong) {
        entry.songs.push({ name: sub.name, track: album.favoriteSong });
      }
    }
  }

  // Compute average rank & sort by points desc, then avg rank asc as tiebreaker
  for (const entry of map.values()) {
    entry.avgRank = entry.voters.reduce((sum, v) => sum + v.rank, 0) / entry.votes;
  }

  return Array.from(map.values()).sort(
    (a, b) => b.points - a.points || a.avgRank - b.avgRank
  );
}

const rankMedal = (rank: number) => {
  if (rank === 1) return "🥇";
  if (rank === 2) return "🥈";
  if (rank === 3) return "🥉";
  return null;
};

const LeaderboardRow = ({ album, rank, index }: { album: LeaderboardAlbum; rank: number; index: number }) => {
  const [expanded, setExpanded] = useState(false);
  const medal = rankMedal(rank);
  const hasExtras = album.blurbs.length > 0 || album.songs.length > 0;

  // Deduplicate songs
  const uniqueSongs = useMemo(() => {
    const seen = new Set<string>();
    return album.songs.filter((s) => {
      const lower = s.track.toLowerCase();
      if (seen.has(lower)) return false;
      seen.add(lower);
      return true;
    });
  }, [album.songs]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.35 }}
      className="retro-border rounded-lg bg-card overflow-hidden"
    >
      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex w-full items-center gap-3 px-4 py-4 text-left transition-colors hover:bg-secondary/50 sm:px-5"
      >
        {/* Rank */}
        <div className="flex h-9 w-9 shrink-0 items-center justify-center">
          {medal ? (
            <span className="text-2xl leading-none">{medal}</span>
          ) : (
            <span className="rank-badge flex h-7 w-7 items-center justify-center rounded-full text-xs">
              {rank}
            </span>
          )}
        </div>

        {/* Cover */}
        <AlbumCover artist={album.artist} title={album.title} size="md" />

        {/* Info */}
        <div className="min-w-0 flex-1">
          <p className="truncate font-body text-sm font-medium text-foreground">
            {album.artist}
          </p>
          <p className="truncate font-body text-sm italic text-muted-foreground">
            {album.title}
          </p>
          <div className="mt-1 flex items-center gap-3 font-body text-[11px] text-muted-foreground">
            <span className="flex items-center gap-1 font-medium text-primary">
              <TrendingUp className="h-3 w-3" />
              {album.points} pts
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              {album.votes} {album.votes === 1 ? "pick" : "picks"}
            </span>
            <span className="flex items-center gap-1">
              <Hash className="h-3 w-3" />
              avg #{album.avgRank.toFixed(1)}
            </span>
          </div>
        </div>

        {/* Vote bar + chevron */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1.5">
            {album.voters.slice(0, 4).map((v) => (
              <span
                key={v.name}
                className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 font-display text-[10px] text-primary"
              >
                {v.name.charAt(0)}
              </span>
            ))}
            {album.voters.length > 4 && (
              <span className="font-body text-[10px] text-muted-foreground">
                +{album.voters.length - 4}
              </span>
            )}
          </div>

          {hasExtras && (
            expanded ? (
              <ChevronUp className="h-4 w-4 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-4 w-4 text-muted-foreground" />
            )
          )}
        </div>
      </button>

      {/* Expanded: blurbs + songs */}
      <AnimatePresence>
        {expanded && hasExtras && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border px-4 py-4 sm:px-5 space-y-4">
              {/* Blurbs */}
              {album.blurbs.length > 0 && (
                <div className="space-y-2.5">
                  <h4 className="font-body text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    Why people loved it
                  </h4>
                  {album.blurbs.map((b, i) => (
                    <motion.div
                      key={b.name}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-start gap-2.5 rounded-md bg-secondary/50 px-3 py-2.5"
                    >
                      <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                        <span className="font-display text-[9px] text-primary">
                          {b.name.charAt(0)}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-body text-xs text-secondary-foreground leading-relaxed">
                          "{b.text}"
                        </p>
                        <p className="mt-0.5 font-body text-[10px] text-muted-foreground">
                          — {b.name}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}

              {/* Recommended tracks */}
              {uniqueSongs.length > 0 && (
                <div>
                  <h4 className="mb-2 font-body text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                    Recommended tracks
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {uniqueSongs.map((s) => (
                      <span
                        key={s.track}
                        className="inline-flex items-center gap-1 rounded-full bg-secondary px-2.5 py-1 font-body text-[11px] text-foreground"
                      >
                        <Headphones className="h-3 w-3 text-primary/60" />
                        {s.track}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

const Leaderboard = () => {
  const { submissions, loading } = useSubmissions();
  const leaderboard = useMemo(() => buildLeaderboard(submissions), [submissions]);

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
            <div className="mb-3 flex justify-center">
              <Trophy className="h-10 w-10 text-primary" />
            </div>
            <h1 className="mb-2 font-display text-4xl text-foreground sm:text-5xl">
              Album <span className="text-gradient-retro italic">Leaderboard</span>
            </h1>
            <p className="font-body text-sm text-muted-foreground">
              The most loved albums of 2025, ranked by community picks
            </p>
            <div className="mt-4 flex items-center justify-center gap-4 font-body text-xs text-muted-foreground">
              <span className="rounded-full bg-secondary px-3 py-1">
                {leaderboard.length} albums
              </span>
              <span className="rounded-full bg-secondary px-3 py-1">
                {submissions.length} voters
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Leaderboard */}
      <section className="px-4 pb-16">
        <div className="mx-auto max-w-2xl space-y-3">
          {loading ? (
            <p className="text-center font-body text-sm text-muted-foreground py-10">Loading leaderboard…</p>
          ) : leaderboard.length === 0 ? (
            <p className="text-center font-body text-sm text-muted-foreground py-10">No picks yet — submit yours!</p>
          ) : (
            leaderboard.map((album, i) => (
              <LeaderboardRow
                key={album.label}
                album={album}
                rank={i + 1}
                index={i}
              />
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

export default Leaderboard;
