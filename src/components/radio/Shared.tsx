import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowUpRight, Play } from "lucide-react";
import { station, phoneLink } from "@/src/content/radio";
import { ListenLiveButton } from "../player/ListenLiveButton";

export function Emblem({ size = 40 }: { size?: number }) {
  return (
    <Image
      src="/images/anchor-radio-emblem.png"
      alt=""
      width={size}
      height={size}
      className="ar-logo"
      style={{ height: size, width: size }}
    />
  );
}
export function Call() {
  return (
    <a className="ar-btn" href={phoneLink}>
      <Phone size={17} />
      {station.hotline}
    </a>
  );
}
export function Social({ children }: { children: React.ReactNode }) {
  return (
    <a
      className="ar-btn outline-btn"
      href={station.facebook}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <ArrowUpRight size={18} />
    </a>
  );
}
export function Credit() {
  return (
    <small>
      {station.name} is a ministry of{" "}
      <Link className="underline" href="/church">
        Bible Baptist Church, Dauis.
      </Link>
    </small>
  );
}
export function PlayButton() {
  return (
    <ListenLiveButton className="ar-btn play-btn">
      <span>
        <Play size={16} fill="currentColor" />
      </span>
      Play Live Radio
    </ListenLiveButton>
  );
}
export function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="ar-label">{children}</div>;
}
export function Band({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section className="ar-dark">
      <div className="ar-wrap ar-band">
        <SectionLabel>{station.name}</SectionLabel>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
export function pageMeta(title: string, description: string) {
  const full =
    title === station.name
      ? title + " | The Best Christian Music in Bohol"
      : title + " | " + station.name;
  return {
    title: full,
    description,
    openGraph: {
      title: full,
      description,
      images: ["/images/anchor-radio-emblem.png"],
    },
  };
}
