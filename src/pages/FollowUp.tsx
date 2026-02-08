import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { MessageSquare, Music, Send, SkipForward, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import NavHeader from "@/components/NavHeader";
import type { Album } from "@/data/albums2025";
import { supabase } from "@/lib/supabase";

interface FollowUpEntry {
  why: string;
  song: string;
}

const FollowUp = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const { name, albums, submissionId } = (location.state as { name: string; albums: Album[]; submissionId: string }) || {
    name: "",
    albums: [],
    submissionId: "",
  };

  const [entries, setEntries] = useState<Record<number, FollowUpEntry>>(
    () => Object.fromEntries(albums.map((_, i) => [i, { why: "", song: "" }]))
  );
  const [done, setDone] = useState(false);

  // Redirect if no data
  if (!albums.length) {
    navigate("/", { replace: true });
    return null;
  }

  const updateEntry = (index: number, field: keyof FollowUpEntry, value: string) => {
    setEntries((prev) => ({
      ...prev,
      [index]: { ...prev[index], [field]: value },
    }));
  };

  const handleSubmit = async () => {
    const followUpData = albums.map((album, i) => ({
      album,
      why: entries[i]?.why.trim() || null,
      song: entries[i]?.song.trim() || null,
    }));

    // Update each album's extras in Supabase
    for (const item of followUpData) {
      if (item.why || item.song) {
        await supabase
          .from("submission_albums")
          .update({
            blurb: item.why,
            favorite_song: item.song,
          })
          .eq("submission_id", submissionId)
          .eq("label", item.album.label);
      }
    }

    setDone(true);
  };

  if (done) {
    return (
      <div className="min-h-screen bg-background paper-texture">
        <NavHeader />
        <div className="flex min-h-[70vh] items-center justify-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-lg text-center"
          >
            <div className="retro-border rounded-lg bg-card p-8 sm:p-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <CheckCircle2 className="mx-auto mb-5 h-14 w-14 text-primary" />
              </motion.div>
              <h2 className="mb-2 font-display text-3xl text-foreground">
                All done, {name}!
              </h2>
              <p className="mb-6 font-body text-sm text-muted-foreground">
                Thanks for sharing your thoughts on your top picks.
              </p>
              <Button
                onClick={() => navigate("/")}
                variant="outline"
                className="gap-2 border-border font-body text-foreground hover:bg-secondary"
              >
                Back to Home
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background paper-texture">
      <NavHeader />

      <section className="px-4 py-10 sm:py-14">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl"
        >
          {/* Header */}
          <div className="mb-8 text-center">
            <h1 className="mb-2 font-display text-3xl text-foreground sm:text-4xl">
              One more thing, {name}…
            </h1>
            <p className="font-body text-sm text-muted-foreground">
              Tell us more about your picks — totally optional!
            </p>
          </div>

          {/* Album follow-ups */}
          <div className="space-y-4">
            {albums.map((album, i) => (
              <motion.div
                key={album.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="retro-border rounded-lg bg-card p-4 sm:p-5"
              >
                {/* Album header */}
                <div className="mb-4 flex items-center gap-3">
                  <span className="rank-badge flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-xs">
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-body text-sm font-medium text-foreground">
                      {album.title}
                    </p>
                    <p className="truncate font-body text-xs text-muted-foreground">
                      {album.artist}
                    </p>
                  </div>
                </div>

                {/* Follow-up fields */}
                <div className="space-y-3">
                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 font-body text-xs text-muted-foreground">
                      <MessageSquare className="h-3 w-3" />
                      Tell us a little about why you loved this album
                    </label>
                    <Textarea
                      placeholder="What made it special?"
                      value={entries[i]?.why || ""}
                      onChange={(e) => updateEntry(i, "why", e.target.value)}
                      maxLength={500}
                      className="retro-border min-h-[60px] resize-none bg-secondary font-body text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
                    />
                  </div>

                  <div>
                    <label className="mb-1.5 flex items-center gap-1.5 font-body text-xs text-muted-foreground">
                      <Music className="h-3 w-3" />
                      Which song should your friends check out?
                    </label>
                    <Input
                      placeholder="Track name"
                      value={entries[i]?.song || ""}
                      onChange={(e) => updateEntry(i, "song", e.target.value)}
                      maxLength={200}
                      className="retro-border bg-secondary font-body text-sm text-foreground placeholder:text-muted-foreground focus-visible:ring-primary"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-between">
            <Button
              onClick={handleSubmit}
              variant="outline"
              className="order-2 gap-2 border-border font-body text-sm text-muted-foreground hover:bg-secondary sm:order-1"
            >
              <SkipForward className="h-4 w-4" />
              Skip & Finish
            </Button>

            <Button
              onClick={handleSubmit}
              size="lg"
              className="glow-warm order-1 gap-2 bg-primary font-body text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:brightness-110 sm:order-2"
            >
              <Send className="h-4 w-4" />
              Submit Extras
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default FollowUp;
