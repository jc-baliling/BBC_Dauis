"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Menu, Play } from "lucide-react";
import { useState } from "react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { ListenLiveButton } from "../../player/ListenLiveButton";
import { TrackedAnchor, TrackedLink } from "@/components/tracked-link";
import { church as c, nav, gospelLink } from "@/src/content/landing";

function MenuLinks({ close }: { close: () => void }) {
  const pathname = usePathname();
  return (
    <>
      {nav.map(([name, url]) => (
        <Link
          key={name}
          href={url}
          aria-current={pathname === url ? "page" : undefined}
          onClick={close}
        >
          {name}
        </Link>
      ))}
      <Link href="/church" onClick={close}>
        Home
      </Link>
      <Link href={gospelLink[1]} onClick={close}>
        {gospelLink[0]}
      </Link>
      <TrackedAnchor event="call_click" href="tel:+63384275091" onClick={close}>
        {c.call}
      </TrackedAnchor>
      <TrackedLink event="directions_click" href="/church/location" onClick={close}>
        Directions
      </TrackedLink>
      <TrackedLink
        className="pill"
        href="/church/visit"
        event="plan_visit_click"
        onClick={close}
      >
        {c.visit}
      </TrackedLink>
    </>
  );
}

export function MobileHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="mobile-page-header">
      <div className="mobile-radio">
        <div>
          <span>{c.frequency}</span>
          <strong>{c.station}</strong>
        </div>
        <ListenLiveButton className="mobile-listen">
          <Play size={15} fill="currentColor" />
          {c.listen}
        </ListenLiveButton>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger aria-label={c.menu}>
            <Menu />
          </SheetTrigger>
          <SheetContent className="home-sheet">
            <SheetTitle>{c.menu}</SheetTitle>
            <nav>
              <MenuLinks close={() => setOpen(false)} />
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
