import {
  Mic,
  BookOpen,
  Moon,
  HeartPulse,
  Music,
  GraduationCap,
} from "lucide-react";
export const programs = [
  {
    program: "The Baptist Voice",
    shortDescription:
      "Afternoon Scripture preaching and gospel truth broadcast live across Bohol.",
    host: "With Bro. John Paul",
    time: "Mon–Fri · 2:00 PM",
    days: "weekday",
    category: "Weekday Anchor Broadcast",
    description:
      "Afternoon Scripture preaching, Christ-centered encouragement, and gospel truth broadcast live across Bohol.",
    icon: Mic,
  },
  {
    program: "What the Bible Says",
    host: "With Bro. Jyro",
    time: "Mon–Fri · 7:00 – 8:30 PM",
    days: "weekday",
    category: "Evening Bible Study",
    description:
      "Evening verse-by-verse Bible study and practical answers from God's Word.",
    icon: BookOpen,
  },
  {
    program: "Medical Matters",
    host: "With Nurse Beth",
    time: "Saturday · 10:00 AM",
    days: "saturday",
    category: "Saturday Wellness",
    description:
      "Trusted family health guidance, wellness tips, and compassionate care insights.",
    icon: HeartPulse,
  },
  {
    program: "Old Timers",
    host: "With Tita Mel",
    time: "Saturday · 12:00 NN",
    days: "saturday",
    category: "Classic Hymns",
    description:
      "Beloved classic hymns, timeless gospel songs, and warm midday fellowship.",
    icon: Music,
  },
  {
    program: "Education for Life",
    host: "With Sir Jun",
    time: "Saturday · 5:00 PM",
    days: "saturday",
    category: "Community Learning",
    description:
      "Biblical wisdom for students, parents, and lifelong learners in our community.",
    icon: GraduationCap,
  },
  {
    program: "Evening Echoes",
    host: "With Bro. Sam & Bro. Gian",
    time: "Mon–Fri · 10:00 PM",
    days: "weekday",
    category: "Nightly Devotional",
    description:
      "Late-night Christian music, listener reflections, and peaceful devotionals before rest.",
    icon: Moon,
  },
] as const;
export const facebook = "https://www.facebook.com/anchorradio1069fm";
export const hotline = "0999-962-2239";
export const phoneLink = "tel:09999622239";

export const station = {
  name: "Anchor Radio 106.9FM",
  frequency: "106.9 FM",
  city: "Tagbilaran City, Bohol",
  hotline,
  facebook,
  tagline: "The best Christian music in Bohol",
};
export const historyText = "[Short history: year started, coverage area]";
