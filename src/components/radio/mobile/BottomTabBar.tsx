"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCasterDock } from "../../player/CasterDock";
import { tabs } from "./links";
export function BottomTabBar() {
  const path = usePathname(),
    dock = useCasterDock();
  return (
    <nav aria-label="Radio shortcuts" className="mobile-tabs lg:hidden">
      {tabs.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={path === href ? "page" : undefined}
          onNavigate={() => {
            if (href === "/") dock.setOpen(true);
          }}
        >
          <Icon size={22} aria-hidden />
          {label}
        </Link>
      ))}
    </nav>
  );
}
