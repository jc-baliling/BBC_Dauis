"use client";

import { useCasterDock } from "./CasterDock";

type Props = { className?: string; children?: React.ReactNode };

export function ListenLiveButton({ className, children }: Props) {
  const { open, setOpen } = useCasterDock();
  return (
    <button type="button" className={className} aria-controls="caster-dock"
      aria-expanded={open} onClick={() => setOpen(true)}>
      {children ?? "Listen Live"}
    </button>
  );
}
