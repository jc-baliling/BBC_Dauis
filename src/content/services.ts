import { sundayServices, weekdayServices } from "./service-times";
const notes = [
  "All ages",
  "Main Sanctuary",
  "A.B.L.E. Youth",
  "Couples fellowship",
  "Main Sanctuary",
];
export const gatherings = {
  label: "Worship With Us",
  title: "Weekly Gatherings",
  tabs: [
    {
      name: "Sundays",
      rows: sundayServices.map(([time, title], index) => ({
        time,
        title,
        note: notes[index],
      })),
    },
    {
      name: "Midweek",
      rows: weekdayServices.map(([time, title]) => ({
        time,
        title,
        note: "6:00 PM",
      })),
    },
  ],
  guide: "First Time Here?",
  expect: "What to expect on Sunday",
  items: [
    [
      "Warm Welcome",
      "Arrive 15 minutes early. Greeters will help you find a seat.",
    ],
    [
      "Bible-Centered Worship",
      "Congregational hymns and clear preaching from Scripture.",
    ],
    ["Easy to Find", "Hontanosas Rd., Zone 1, Totolan, Dauis, Bohol."],
  ],
} as const;
