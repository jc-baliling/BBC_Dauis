import { Band, pageMeta } from "@/src/components/radio/Shared";
import { TuneInCards } from "@/src/components/radio/TuneInCards";
import { RadioConsole } from "@/src/components/radio/ListenHero";
import { FAQ } from "@/src/components/radio/FAQ";
const title = "Three Ways to Tune In",
  description =
    "Listen on FM, stream online or follow Anchor Radio on Facebook.";
export const metadata = pageMeta(title, description);
export default function Page() {
  return (
    <>
      <Band title={title} description={description} />
      <TuneInCards standalone />
      <section className="ar-wrap ar-section grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <h2>Play Live Radio</h2>
          <RadioConsole />
        </div>
        <FAQ />
      </section>
    </>
  );
}
