"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

import Image from "next/image";
import { ChevronDown, ChevronUp, Radio, ArrowUpRight } from "lucide-react";
import { station } from "@/src/content/radio";
import styles from "./CasterDock.module.css";

type DockState = { open: boolean; setOpen: (value: boolean) => void };
const DockContext = createContext<DockState | null>(null);

export function useCasterDock() {
  const dock = useContext(DockContext);
  if (!dock) throw new Error("ListenLiveButton requires CasterDockProvider");
  return dock;
}

export function CasterDockProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);

  const [minimized, setMinimized] = useState(false);
  const activated = open || minimized;
  const expand = useRef<HTMLButtonElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLElement>(null);
  const minimize = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!activated) return;
    const container = host.current;
    const token = process.env.NEXT_PUBLIC_CASTER_PUBLIC_TOKEN;
    const channel = process.env.NEXT_PUBLIC_CASTER_CHANNEL_ID;
    if (!container || !token || !channel) return;

    // Defer insertion so Strict Mode's initial cleanup cancels the first load.
    const script = document.createElement("script");
    const timer = window.setTimeout(() => {
      const widget = document.createElement("div");
      widget.className = "cstrEmbed";
      Object.assign(widget.dataset, {
        type: "newStreamPlayer",
        publictoken: token,
        channelid: channel,
        theme: "dark",
        color: getComputedStyle(container)
          .getPropertyValue("--light-primary")
          .trim()
          .replace("#", ""),
        rendered: "false",
      });
      for (const label of [
        "Shoutcast Hosting",
        "Stream Hosting",
        "Radio Server Hosting",
      ]) {
        const link = document.createElement("a");
        link.href = "https://www.caster.fm";
        link.textContent = label;
        widget.append(link);
      }
      container.append(widget);
      script.src = "https://cdn.cloud.caster.fm/widgets/embed.js";
      script.async = true;
      document.body.append(script);
    }, 0);
    return () => {
      clearTimeout(timer);
      script.remove();
      container.replaceChildren();
    };
  }, [activated]);

  useEffect(() => {
    const panel = dock.current;
    if (!open || !panel) return;

    minimize.current?.focus({ preventScroll: true });
    const measure = () =>
      document.body.style.setProperty(
        "--dock-height",
        panel.offsetHeight + "px",
      );
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(panel);
    return () => {
      observer.disconnect();
      document.body.style.removeProperty("--dock-height");
    };
  }, [open]);

  useEffect(() => {
    if (minimized && !open) expand.current?.focus({ preventScroll: true });
  }, [minimized, open]);

  return (
    <DockContext.Provider value={{ open, setOpen }}>
      {children}
      <div
        style={{
          height:
            minimized && !open
              ? "calc(82px + env(safe-area-inset-bottom))"
              : "var(--dock-height, 0px)",
        }}
      />
      <section
        ref={dock}
        id="caster-dock"
        aria-label="Anchor Radio 106.9FM player"
        aria-hidden={!open}
        inert={!open}
        className={styles.dock}
      >
        <div className={styles.panel}>
          <div className={styles.identity}>
            <Image
              src="/images/anchor-radio-emblem.png"
              alt=""
              width={52}
              height={52}
            />
            <div>
              <strong>Anchor Radio</strong>
              <span>
                <Radio size={15} aria-hidden />
                {station.frequency} · Bohol
              </span>
            </div>
          </div>
          <button
            ref={minimize}
            type="button"
            className={styles.control}
            aria-label="Minimize player"
            title="Minimize player"
            onClick={() => {
              setMinimized(true);
              setOpen(false);
            }}
          >
            <ChevronDown aria-hidden />
          </button>
          <div className={styles.host} ref={host} />
          <p className={styles.help}>
            <span>Player not loading? </span>
            <a
              href={station.facebook}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.fullLink}>
                Open Anchor Radio on Facebook.
              </span>
              <span className={styles.shortLink}>Listen on Facebook</span>
              <ArrowUpRight size={14} aria-hidden />
            </a>
          </p>
        </div>
      </section>
      {minimized && !open && (
        <button
          className={styles.expand}
          ref={expand}
          type="button"
          aria-controls="caster-dock"
          aria-expanded={false}
          aria-label="Expand Anchor Radio player"
          onClick={() => setOpen(true)}
        >
          <Radio size={19} aria-hidden />
          {station.frequency}
          <ChevronUp size={17} aria-hidden />
        </button>
      )}
    </DockContext.Provider>
  );
}
