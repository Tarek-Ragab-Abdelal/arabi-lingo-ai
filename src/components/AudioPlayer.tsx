import { Square, Volume2 } from "lucide-react";
import { useSpeech } from "@/hooks/useSpeech";
import { cn } from "@/lib/utils";

interface AudioPlayerProps {
  text: string;
  lang?: string;
  /** Distinguishes two players that read the same text */
  id?: string;
  className?: string;
}

/** Small listen button that reads one English word or sentence aloud */
export const AudioPlayer = ({ text, lang = "en-US", id, className }: AudioPlayerProps) => {
  const { speak, stop, speakingKey } = useSpeech();
  const key = id ?? text;
  const isPlaying = speakingKey === key;

  return (
    <button
      type="button"
      onClick={() => (isPlaying ? stop() : speak(key, text, { lang }))}
      aria-label={isPlaying ? "إيقاف النطق" : `استمع: ${text}`}
      title={isPlaying ? "إيقاف" : "استمع"}
      className={cn(
        "inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border bg-card text-muted-foreground",
        "transition-colors duration-150 ease-out-soft hover:bg-secondary hover:text-foreground active:scale-[0.97]",
        isPlaying && "border-primary/40 bg-primary/5 text-primary hover:bg-primary/10 hover:text-primary",
        className,
      )}
    >
      {isPlaying ? <Square className="h-3.5 w-3.5 fill-current" strokeWidth={1.5} /> : <Volume2 className="h-[18px] w-[18px]" strokeWidth={1.5} />}
    </button>
  );
};
