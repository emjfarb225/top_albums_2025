import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Submission, AlbumWithExtras } from "@/types/submission";

export function useSubmissions() {
  const [submissions, setSubmissions] = useState<Submission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSubmissions() {
      setLoading(true);

      // 1. Get all submissions
      const { data: subs, error: subErr } = await supabase
        .from("submissions")
        .select("id, name, created_at")
        .order("created_at", { ascending: false });

      if (subErr || !subs) {
        console.error("Error fetching submissions:", subErr);
        setLoading(false);
        return;
      }

      // 2. Get all albums
      const { data: albums, error: albumErr } = await supabase
        .from("submission_albums")
        .select("submission_id, rank, artist, title, label, blurb, favorite_song");

      if (albumErr || !albums) {
        console.error("Error fetching albums:", albumErr);
        setLoading(false);
        return;
      }

      // 3. Group albums by submission_id
      const albumsBySubId = new Map<string, AlbumWithExtras[]>();
      for (const a of albums) {
        const list = albumsBySubId.get(a.submission_id) || [];
        list.push({
          artist: a.artist,
          title: a.title,
          label: a.label,
          blurb: a.blurb || undefined,
          favoriteSong: a.favorite_song || undefined,
        });
        albumsBySubId.set(a.submission_id, list);
      }

      // 4. Combine into Submission shape, sorted by rank
      const result: Submission[] = subs.map((s) => {
        const subAlbums = albumsBySubId.get(s.id) || [];
        return {
          id: s.id,
          name: s.name,
          submittedAt: s.created_at,
          albums: subAlbums,
        };
      });

      setSubmissions(result);
      setLoading(false);
    }

    fetchSubmissions();
  }, []);

  return { submissions, loading };
}
