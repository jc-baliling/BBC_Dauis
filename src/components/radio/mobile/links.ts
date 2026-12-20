import {
  Radio,
  CalendarDays,
  Podcast,
  Heart,
  BookOpen,
  RadioTower,
} from "lucide-react";
import { showStationListings } from "@/src/content/flags";
export const tabs = [
  { href: "/", label: "Live", icon: Radio },
  { href: "/lineup", label: "Programs", icon: CalendarDays },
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
  ...(showStationListings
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
