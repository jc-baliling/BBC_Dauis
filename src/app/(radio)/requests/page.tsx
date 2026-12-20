import { Band, pageMeta } from "@/src/components/radio/Shared";
import { ConnectHub } from "@/src/components/radio/ConnectHub";

const title = "Send a Song Dedication or Prayer Request",
  description =
    "Send a greeting, dedicate a song or share a prayer request with Anchor Radio.";
export const metadata = pageMeta(
  "/requests",
  "Song Dedications and Prayer Requests",
  "Send a greeting, dedicate a Christian song or share a prayer request with Anchor Radio 106.9 FM in Dauis, Bohol.",
);
export default function Page() {
  return (
    <>
      <Band title={title} description={description} />
      <ConnectHub standalone />
    </>
  );
}
