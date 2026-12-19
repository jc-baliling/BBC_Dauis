import { Play } from "lucide-react";
import { ListenLiveButton } from "../../player/ListenLiveButton";
export function StoryListenButton({ label }: { label: string }) {
  return (
    <ListenLiveButton className="ar-btn play-btn">
      <span>
        <Play size={16} fill="currentColor" />
      </span>
      {label}
    </ListenLiveButton>
  );
}
