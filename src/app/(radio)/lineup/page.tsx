import { Band, pageMeta, Social } from "@/src/components/radio/Shared";
import { ProgramsSection } from "@/src/components/radio/ProgramsSection";
const title = "Programs Through the Week",
  description = "Explore weekday and Saturday broadcasts on Anchor Radio.";
export const metadata = pageMeta(
  "/lineup",
  "Radio Program Schedule",
  "Find weekday and Saturday broadcast times for Christian music and Bible preaching on Anchor Radio 106.9 FM in Bohol, Philippines.",
);
export default function Page() {
  return (
    <>
      <Band title={title} description={description} />
      <ProgramsSection standalone />
      <div className="ar-wrap pb-16">
        <div className="ar-dark ar-box">
          <h2>Never Miss a Broadcast</h2>
          <Social>Follow Anchor Radio on Facebook.</Social>
        </div>
      </div>
    </>
  );
}
