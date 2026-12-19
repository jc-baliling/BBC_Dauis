import { Equalizer } from "../player/Equalizer";
import { PlayerStatusText } from "../player/PlayerStatusText";
import { VolumeControl } from "../player/VolumeControl";
import { HeroMobile } from "./mobile/HeroMobile";
import { TelemetryStripMobile } from "./mobile/TelemetryStripMobile";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import { station, weeklyShowCount, phoneLink } from "@/src/content/radio";
import { PlayPauseButton } from "../player/PlayPauseButton";
import { EncryptedText } from "../ui/encrypted-text";
import { Emblem, PlayButton } from "./Shared";
import { existsSync } from "node:fs";
import studio from "../../../public/img/listen-bg.webp";
import team from "../../../public/images/ministry-radio.jpg";


export function RadioConsole({
  showTeamPhoto = false,
}: {
  showTeamPhoto?: boolean;
}) {
  return (
    <div className="ar-deck">
      {showTeamPhoto ? (
        <Image
          src={team}
          alt="The Anchor Radio team gathered around the studio mixing desk"
          className="w-full h-auto"
          sizes="(min-width: 1152px) 435px, (min-width: 1024px) 38vw, 100vw"
          loading="lazy"
        />
      ) : (
        <div className="ar-dial">
          {existsSync("public/images/console.jpg") ? (
            <Image
              src="/images/console.jpg"
              alt=""
              fill
              sizes="500px"
              className="object-cover opacity-40"
            />
          ) : (
            <div className="ar-wave" aria-hidden>
              {Array.from({ length: 92 }, (_, i) => (
                <i
                  key={i}
                  style={{
                    height:
                      12 +
                      Math.abs(Math.sin(i * 3.65) * Math.cos(i * 0.12)) * 108,
                  }}
                />
              ))}
            </div>
          )}
          <div className="relative">
            <span className="ar-label">Frequency</span>
            <strong className="block text-5xl">106.9</strong>
          </div>
          <span className="ar-chip">FM Stereo</span>
        </div>
      )}
      <div className="ar-panel">
        <div className="flex items-center gap-3">
          <div className="relative shrink-0"><Emblem size={48} /><Equalizer /></div>
          <div className="min-w-0 flex-1">
            <strong>Anchor Radio Live</strong>
            <PlayerStatusText />
          </div>
          <PlayPauseButton />
        </div>
        <VolumeControl />
      </div>
    </div>
  );
}
export function ListenHero() {
  return (
    <>
      <section className="ar-dark relative">
        {existsSync("public/images/hero-studio.jpg") ? (
          <Image
            src="/images/hero-studio.jpg"
            fill
            priority
            sizes="100vw"
            alt={station.name + " broadcast studio in " + station.city}
            className="ar-photo"
          />
        ) : (
          <Image
            src={studio}
            priority
            sizes="100vw"
            alt={station.name + " broadcast studio in " + station.city}
            className="ar-photo"
          />
        )}
        <div className="ar-wrap ar-stage relative grid lg:grid-cols-12 gap-8 items-center">
          <div className="station-copy lg:col-span-7">
            <HeroMobile>
              <h1>The Best Choice of Sound Christian Music.</h1>
            </HeroMobile>
            <div className="hidden lg:flex flex-wrap gap-3">
              <PlayButton controls />
              <Link href="/lineup" className="ar-btn outline-btn ar-explore">
                <CalendarDays size={20} />
                Explore Lineup
              </Link>
            </div>
          </div>
          <div className="hidden lg:block lg:col-span-5">
            <RadioConsole showTeamPhoto />
          </div>
        </div>
      </section>
      <TelemetryStripMobile />
      <div className="ar-stats hidden lg:block">
        <div className="ar-wrap grid grid-cols-2 md:grid-cols-4">
          {[
            [station.frequency, "Bohol Broadcast Signal"],
            ["24 / 7", "Global Online Stream"],
            [String(weeklyShowCount), "Weekly Live Programs"],
            [station.hotline, "Direct Studio Hotline"],
          ].map(([value, label]) => {
            const display = (
              <EncryptedText
                text={value}
                charset="·:/+×="
                revealDelayMs={55}
                flipDelayMs={45}
                encryptedClassName="ar-scramble"
              />
            );
            return (
              <div key={label}>
                <strong>
                  {value === station.hotline ? (
                    <a href={phoneLink}>{display}</a>
                  ) : (
                    display
                  )}
                </strong>
                {label}
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
