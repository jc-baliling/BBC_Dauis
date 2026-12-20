import Image from "next/image";
import Link from "next/link";
import { Phone, ArrowUpRight } from "lucide-react";
import { station, phoneLink } from "@/src/content/radio";
import { PlayLiveButton } from "../player/PlayLiveButton";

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
export function PlayButton({ controls = false }: { controls?: boolean }) {
  return <PlayLiveButton controls={controls} className="ar-btn play-btn" />;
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
export function pageMeta(path: string, title: string, description: string) {
  const full =
    title === station.name
      ? title + " | " + station.tagline
      : title + " | " + station.name;
  return {
    alternates: { canonical: path },
    title: full,
    description,
    openGraph: {
      url: path,
      siteName: station.name,
      locale: "en_PH",
      title: full,
      description,
      images: ["/images/anchor-share-final.jpg"],
    },
  };
}
