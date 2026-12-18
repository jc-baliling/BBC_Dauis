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
    host: "With Bro. John Paul",
    time: "Mon–Fri · 2:00 PM",
    days: "weekday",
    category: "Weekday Teaching",
    description:
      "Afternoon Scripture preaching, encouragement, and gospel truth for families across Bohol.",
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
    program: "Evening Echoes",
    host: "With Bro. Sam & Bro. Gian",
    time: "Mon–Fri · 10:00 PM",
    days: "weekday",
    category: "Nightly Devotional",
    description:
      "Late-night Christian music, listener reflections, and peaceful devotionals before rest.",
    icon: Moon,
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
] as const;
