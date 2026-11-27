import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Music, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";

// Royalty-free ambient classical piano (public CDN)
const SRC = "https://cdn.pixabay.com/audio/2022/10/30/audio_347111d654.mp3";

export function MusicToggle({ autoplayWhen }: { autoplayWhen: boolean }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!audioRef.current) {
      const a = new Audio(SRC);
      a.loop = true;
      a.volume = 0.45;
      audioRef.current = a;
    }
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  useEffect(() => {
    if (autoplayWhen && audioRef.current && !playing) {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
    }
  }, [autoplayWhen, playing]);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (playing) { a.pause(); setPlaying(false); }
    else { a.play().then(() => setPlaying(true)).catch(() => {}); }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 3 }}
      className="fixed bottom-5 right-5 z-40"
    >
      <Button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Mute music" : "Play music"}
        variant="outline"
        size="icon"
        className="h-12 w-12 rounded-full border-primary/50 bg-background/80 text-primary shadow-stage backdrop-blur transition hover:bg-primary hover:text-primary-foreground"
      >
        {playing ? <Music aria-hidden="true" className="h-5 w-5 animate-shimmer" /> : <VolumeX aria-hidden="true" className="h-5 w-5" />}
      </Button>
    </motion.div>
  );
}
