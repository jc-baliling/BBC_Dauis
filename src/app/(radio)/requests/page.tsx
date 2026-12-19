import { Band, pageMeta } from "@/src/components/radio/Shared";
import { ConnectHub } from "@/src/components/radio/ConnectHub";

const title = "Send a Song Dedication or Prayer Request",
  description =
    "Send a greeting, dedicate a song or share a prayer request with Anchor Radio.";
export const metadata = pageMeta(title, description);
export default function Page() {
  return (
    <>
      <Band title={title} description={description} />
      <ConnectHub standalone />
    </>
  );
}
