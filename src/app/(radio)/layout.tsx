import { MiniPlayer } from "@/src/components/player/MiniPlayer";
import { RadioHeader } from "@/src/components/radio/RadioHeader";
import { RadioFooter } from "@/src/components/radio/RadioFooter";
import { BottomTabBar } from "@/src/components/radio/mobile/BottomTabBar";
import "./radio.css";
import "./mobile.css";
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="ar">
      <RadioHeader />
      <main id="main">{children}</main>
      <RadioFooter />
      <MiniPlayer />
      <BottomTabBar />
    </div>
  );
}
