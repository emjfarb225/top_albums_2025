import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, Reorder } from "framer-motion";
import { Disc3, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import AlbumPicker from "./AlbumPicker";
import type { Album } from "@/data/albums2025";
import { supabase } from "@/lib/supabase";

interface Slot {
  id: string;
  album: Album | null;
}

const createSlots = (): Slot[] =>
  Array.from({ length: 10 }, (_, i) => ({ id: `slot-${i}`, album: null }));

const AlbumForm = () => {
  const [slots, setSlots] = useState<Slot[]>(createSlots);
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const updateSelection = (slotId: string, album: Album | null) => {
    setSlots((prev) =>
      prev.map((s) => (s.id === slotId ? { ...s, album } : s))
    );
  };

  // Labels already selected (to prevent duplicates)
  const selectedLabels = slots
    .filter((s) => s.album !== null)
    .map((s) => s.album!.label);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const filled = slots
      .filter((s) => s.album !== null)
      .map((s) => s.album!);

    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }

    if (filled.length === 0) {
      toast.error("Please select at least one album.");
      return;
    }

    // 1. Insert submission row
    const { data, error } = await supabase
      .from("submissions")
      .insert({ name: name.trim() })
      .select("id")
      .single();

    console.log("Submission insert result:", { data, error });

    if (error || !data) {
      toast.error("Something went wrong saving your picks.");
      console.error("Submission error:", error);
      return;
    }

    // 2. Insert album rows
    const albumRows = filled.map((a, i) => ({
      submission_id: data.id,
      rank: i + 1,
      artist: a.artist,
      title: a.title,
      label: a.label,
    }));

    console.log("Album rows to insert:", albumRows);

    const { data: albumData, error: albumError } = await supabase
      .from("submission_albums")
      .insert(albumRows)
      .select();

    console.log("Album insert result:", { albumData, albumError });

    if (albumError) {
      toast.error("Something went wrong saving your albums.");
      console.error("Album insert error:", albumError);
      return;
    }

    toast.success("Your picks have been recorded!");
    navigate("/follow-up", {
      state: { name: name.trim(), albums: filled, submissionId: data.id },
    });
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-2xl">
      <div className="retro-border rounded-lg bg-card p-5 sm:p-8">
        {/* Header */}
        <div className="mb-6 flex items-center gap-3 border-b border-border pb-5">
          <Disc3 className="h-8 w-8 text-primary animate-spin-slow" />
          <div>
            <h2 className="font-display text-2xl text-foreground sm:text-3xl">
              Your Top 10
            </h2>
            <p className="font-body text-xs text-muted-foreground tracking-wide">
              ALBUMS OF 2025
            </p>
          </div>
        </div>

        {/* Name */}
        <div className="mb-6">
          <label className="mb-1.5 block font-body text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Your Name
          </label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={100}
            className="retro-border w-full rounded-md bg-secondary px-3 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>

        {/* Album pickers */}
        <div className="mb-6">
          <label className="mb-3 block font-body text-xs font-medium uppercase tracking-wider text-muted-foreground">
            Select your albums
            <span className="ml-1 normal-case tracking-normal text-muted-foreground/70">
              (at least 1 · drag to reorder)
            </span>
          </label>
          <Reorder.Group
            axis="y"
            values={slots}
            onReorder={setSlots}
            className="space-y-2.5"
          >
            {slots.map((slot, index) => (
              <AlbumPicker
                key={slot.id}
                slot={slot}
                rank={index + 1}
                onChange={(album) => updateSelection(slot.id, album)}
                excludeLabels={selectedLabels.filter(
                  (l) => l !== slot.album?.label
                )}
              />
            ))}
          </Reorder.Group>
        </div>

        {/* Submit */}
        <Button
          type="submit"
          size="lg"
          className="glow-warm w-full gap-2 bg-primary font-body text-sm font-semibold uppercase tracking-wider text-primary-foreground hover:brightness-110"
        >
          <Send className="h-4 w-4" />
          Submit Your Picks
        </Button>
      </div>
    </form>
  );
};

export default AlbumForm;
