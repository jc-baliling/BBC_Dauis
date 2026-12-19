"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Emblem } from "../Shared";
import { station } from "@/src/content/radio";
import { MobileNavDrawer } from "./MobileNavDrawer";
function Brand() {
  return (
    <>
      <Emblem size={36} />
      <span>
        Anchor Radio<small>{station.frequency} · Live</small>
      </span>
    </>
  );
}
export function MobileHeader() {
  const dialog = useRef<HTMLDialogElement>(null),
    opener = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const path = usePathname();
  useEffect(() => {
    const drawer = dialog.current;
    const desktop = matchMedia("(min-width:1024px)");
    const close = () => drawer?.close();
    desktop.addEventListener("change", close);
    return () => {
      desktop.removeEventListener("change", close);
      close();
    };
  }, [path]);
  function close() {
    dialog.current?.close();
  }
  return (
    <header className="mobile-header lg:hidden">
      <div className="ar-wrap mobile-row">
        <Link href="/">
          <Brand />
        </Link>
        <button
          ref={opener}
          aria-expanded={open}
          aria-controls="station-menu"
          aria-label="Open navigation"
          onClick={() => {
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          <Menu />
        </button>
      </div>
      <dialog
        id="station-menu"
        aria-label="Station menu"
        ref={dialog}
        onClose={() => {
          setOpen(false);
          opener.current?.focus({ preventScroll: true });
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        <div className="ar-wrap mobile-row">
          <span>
            <Brand />
          </span>
          <button aria-label="Close navigation" onClick={close}>
            <X />
          </button>
        </div>
        <MobileNavDrawer close={close} />
      </dialog>
    </header>
  );
}
