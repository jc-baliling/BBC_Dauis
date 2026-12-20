import { Band, pageMeta } from "@/src/components/radio/Shared";
import { ProgramsSection } from "@/src/components/radio/ProgramsSection";
import { programs } from "@/src/content/radio";
import { Social } from "@/src/components/radio/Shared";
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
        <h2>By day</h2>
        <div className="grid lg:grid-cols-2 gap-6 my-6">
          {["weekday", "saturday"].map((day) => (
            <div className="ar-box" key={day}>
              <h3>{day === "weekday" ? "Weekdays" : "Saturdays"}</h3>
              {programs
                .filter((s) => s.days === day)
                .map((s) => (
                  <div key={s.program} className="ar-row">
                    {s.program}
                    <b>{s.time.split(" · ")[1]}</b>
                  </div>
                ))}
            </div>
          ))}
        </div>
        <div className="ar-dark ar-box">
          <h2>Never miss a show.</h2>
          <Social>Follow Anchor Radio on Facebook.</Social>
        </div>
      </div>
    </>
  );
}
