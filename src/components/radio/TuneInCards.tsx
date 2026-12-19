import { station } from "@/src/content/radio";
import { SectionLabel, PlayButton, Social } from "./Shared";
export function TuneInCards({ standalone = false }) {
  return (
    <section className="ar-soft">
      <div className="ar-wrap ar-section">
        {!standalone && (
          <>
            <SectionLabel>Listen Anywhere</SectionLabel>
            <h2>Three Ways to Tune In</h2>
          </>
        )}
        <div className="tune-grid grid lg:grid-cols-3 gap-6">
          <article className="ar-box">
            <SectionLabel>01 · FM Dial</SectionLabel>
            <h3>106.9 FM Across Bohol</h3>
            <p>
              Tune any car, home, or portable FM radio to 106.9 FM to hear our
              broadcasts from {station.city}.
            </p>
          </article>
          <article className="ar-box">
            <SectionLabel>02 · Online 24/7</SectionLabel>
            <h3>Live Web Audio</h3>
            <p>
              Press Play Live Radio in our hero console to stream crystal-clear
              audio worldwide.
            </p>
            <PlayButton />
          </article>
          <article className="ar-box">
            <SectionLabel>03 · Social</SectionLabel>
            <h3>Anchor Radio on Facebook</h3>
            <p>
              Follow our page for daily program reminders, live studio clips,
              and community updates.
            </p>
            <Social>Follow on Facebook</Social>
          </article>
        </div>
      </div>
    </section>
  );
}
