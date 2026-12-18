"use client";
import Link from "next/link";
import { Menu } from "lucide-react";
import { useState } from "react";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { TrackedLink } from "@/components/tracked-link";
import { church as c, nav } from "@/src/content/landing";

export function PillHeader() {
  const [open, setOpen] = useState(false);
  const links = (
    <>
      {nav.map(([name, url]) => (
        <Link key={name} href={url} onClick={() => setOpen(false)}>
          {name}
        </Link>
      ))}
      <TrackedLink
        className="pill"
        href="/visit"
        event="plan_visit_click"
        onClick={() => setOpen(false)}
      >
        {c.visit}
      </TrackedLink>
    </>
  );
  return (
    <header className="pill-head">
      <Link href="/" className="church-brand">
        <span aria-hidden="true">B</span>
        <div>
          {c.name}
          <small>{c.location}</small>
        </div>
      </Link>
      <nav>{links}</nav>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger aria-label={c.menu}>
          <Menu />
        </SheetTrigger>
        <SheetContent className="home-sheet">
          <SheetTitle>{c.menu}</SheetTitle>
          <nav>{links}</nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
