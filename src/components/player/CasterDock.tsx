"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

type DockState = { open: boolean; setOpen: (value: boolean) => void };
const DockContext = createContext<DockState | null>(null);

export function useCasterDock() {
  const dock = useContext(DockContext);
  if (!dock) throw new Error("ListenLiveButton requires CasterDockProvider");
  return dock;
}

export function CasterDockProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const host = useRef<HTMLDivElement>(null);
  const dock = useRef<HTMLElement>(null);
  const minimize = useRef<HTMLButtonElement>(null);

  useEffect(() => {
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
        theme: "light",
        color: "014F86",
        rendered: "false",
      });
      for (const label of ["Shoutcast Hosting", "Stream Hosting", "Radio Server Hosting"]) {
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
  }, []);

  useEffect(() => {
    const panel = dock.current;
    if (!open || !panel) return;
    const trigger = document.activeElement;
    minimize.current?.focus({ preventScroll: true });
    const measure = () => document.body.style.setProperty("--dock-height", panel.offsetHeight + "px");
    const observer = new ResizeObserver(measure);
    measure();
    observer.observe(panel);
    return () => {
      observer.disconnect();
      document.body.style.removeProperty("--dock-height");
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <DockContext.Provider value={{ open, setOpen }}>
      {children}
      <div style={{ height: "var(--dock-height, 0px)" }} />
      <section ref={dock} id="caster-dock" aria-label="Anchor Radio 106.9FM player"
        aria-hidden={!open} inert={!open} className="caster-dock">
        <div className="container">
          <button ref={minimize} type="button" onClick={() => setOpen(false)}>Minimize</button>
          <div ref={host} />
          <p>Player not loading? <a href="https://www.facebook.com/anchorradio1069fm" target="_blank" rel="noopener noreferrer">Open Anchor Radio on Facebook.</a></p>
        </div>
      </section>
    </DockContext.Provider>
  );
}
