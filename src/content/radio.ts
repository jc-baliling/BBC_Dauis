import { contactNumber } from "@/src/content/contact";
import {
  Mic,
  BookOpen,
  Moon,
  HeartPulse,
  GraduationCap,
} from "lucide-react";
const dailyPoster = "/images/prog-daily&balita.jpg";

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
    program: "Daily in the Word",
    cardGroup: "Morning & Evening Broadcasts",
    artwork: dailyPoster,
    host: "With Pastor Aniano Morales",
    time: "Mon–Fri · 6:00 AM",
    days: "weekday",
    category: "Morning Broadcast",
    icon: BookOpen,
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
    artwork: "/images/prog-medicalmatters.jpg",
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
    artwork: "/images/prog-oldtimers.jpg",
    host: "With Tita Mel",
    time: "Saturday · 12:00 NN",
    days: "saturday",
    category: "Bible Reflections",
    description:
      "Tita Mel shares lessons from the Bible with older listeners in mind. All ages are welcome.",
    icon: BookOpen,
  },
  {
    program: "Grounded",
    artwork: "/images/prog-grounded.jpg",
    host: "With Sis. Meccah Salinasal",
    time: "Saturday · 3:00 PM",
    days: "saturday",
    category: "Youth Program",
    description:
      "Join Sis. Meccah for conversations about faith and the everyday challenges young people face.",
    icon: BookOpen,
  },
  {
    program: "Education for Life",
    artwork: "/images/prog-educationforlike.jpg",
    host: "With Sir Jun",
    time: "Saturday · 5:00 PM",
    days: "saturday",
    category: "Community Learning",
    description:
      "Biblical wisdom for students, parents, and lifelong learners in our community.",
    icon: GraduationCap,
  },
  {
    program: "Ang Maayong Balita",
    cardGroup: "Morning & Evening Broadcasts",
    artwork: dailyPoster,
    host: "With Pastor Aniano Morales",
    time: "Mon–Sat · 6:00 PM",
    days: "both",
    category: "Evening Broadcast",
    icon: BookOpen,
  },
  {
    program: "Ang Katin-awan",
    artwork: "/images/prog-katinawan.jpg",
    host: "With Bro. Peter & Bro. Elbie",
    time: "Saturday · 7:00 PM",
    days: "saturday",
    category: "Baptist Doctrine",
    description:
      "Join Bro. Peter and Bro. Elbie as they explore the doctrines of the Baptist faith and their foundations in Scripture.",
    icon: BookOpen,
  },
  {
    program: "From the Pastor's Desk",
    artwork: "/images/prog-pastorsdesk.jpg",
    time: "Saturday · 10:00 PM",
    days: "saturday",
    category: "Saturday Night",
    icon: BookOpen,
  },
  {
    program: "Evening Echoes",
    host: "With Bro. Sam & Bro. Gian",
    time: "Mon–Fri · 10:00 PM",
    days: "weekday",
    category: "Nightly Devotional",
    description:
      "What would you like to hear tonight? Send Bro. Sam and Bro. Gian a message and request your favorite Christian song.",
    icon: Moon,
  },
] as const;
export const weeklyShowCount = programs.length;

export function programsFor(day: "all" | "weekday" | "saturday") {
  return programs.filter((s) => day === "all" || s.days === "both" || s.days === day);
}
export const facebook = "https://www.facebook.com/anchorradio1069fm";
export { phoneLink } from "./contact";

export const station = {
  name: "Anchor Radio 106.9FM",
  frequency: "106.9 FM",
  city: "Dauis, Bohol",
  hotline: contactNumber,
  facebook,
  tagline: "Your Best Choice of Sound Christian Music",
};
