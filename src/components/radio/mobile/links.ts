import {
  Radio,
  CalendarDays,
  Podcast,
  Heart,
  BookOpen,
  RadioTower,
} from "lucide-react";
import { showStations } from "@/src/content/flags";
export const tabs = [
  { href: "/", label: "Live", icon: Radio },
  { href: "/lineup", label: "Lineup", icon: CalendarDays },
  {
    href: "/tune-in",
    label: "Tune In",
    icon: Podcast,
    caption: "FM, web & social",
  },
  {
    href: "/requests",
    label: "Requests",
    icon: Heart,
    caption: "Songs & prayer",
  },
];
export const directory = [
  ...tabs.slice(2),
  {
    href: "/about",
    label: "Our Story",
    icon: BookOpen,
    caption: "Mission in Bohol",
  },
  ...(showStations
    ? [
        {
          href: "/stations",
          label: "Sister Stations",
          icon: RadioTower,
          caption: "Regional network",
        },
      ]
    : []),
];
export const menu = [...tabs.slice(0, 2), ...directory];
