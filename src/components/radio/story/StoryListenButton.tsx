import { Play } from "lucide-react";
import { PlayLiveButton } from "../../player/PlayLiveButton";
export function StoryListenButton({ label }: { label: string }) {
  return (
    <PlayLiveButton className="ar-btn play-btn">
      <span>
        <Play size={16} fill="currentColor" />
      </span>
      {label}
    </PlayLiveButton>
  );
}
