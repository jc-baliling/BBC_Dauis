"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { usePlayer } from "../../player/PlayerProvider";
import { tabs } from "./links";
export function BottomTabBar() {
  const path = usePathname(),
    player = usePlayer();
  return (
    <nav aria-label="Radio shortcuts" className="mobile-tabs lg:hidden">
      {tabs.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          aria-current={path === href ? "page" : undefined}
          onNavigate={() => {
            if (href === "/") player.play();
          }}
        >
          <Icon size={22} aria-hidden />
          {label}
        </Link>
      ))}
    </nav>
  );
}
