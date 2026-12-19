export const church = {
  name: "Bible Baptist Church",
  location: "Dauis, Bohol",
  fullName: "Bible Baptist Church, Dauis",
  visit: "Plan Your Visit",
  schedule: "Service Times",
  menu: "Navigation",
  welcome: "All are welcome.",
  badge: "Sundays at 10:00 AM · Totolan, Dauis",
  heading: "Striving together for the faith of the gospel.",
  introduction:
    "A welcoming Bible-believing church family in Bohol. Join us in person this Sunday or tune in live anytime on Anchor Radio 106.9FM.",
  photo: "Bible Baptist Church congregation in Dauis, Bohol",
  station: "Anchor Radio Live",
  frequency: "On Air · 106.9 FM",
  listen: "Listen Live",
  visitLabel: "Come Say Hello",
  visitTitle: "We'd love to welcome you.",
  address: "Hontanosas Rd., Zone 1, Totolan, Dauis, Bohol PH 6339",
  maps: "https://maps.google.com/?q=Bible+Baptist+Church+Totolan+Dauis+Bohol",
  directions: "Get Directions",
  call: "Call",
  lines: "Direct Lines",
  gospelLabel: "Your New Life in Christ",
  gospelTitle: "Discover the hope of Jesus.",
  gospelBody:
    "Learn about the Bible's message of salvation in our free study guide.",
  download: "Download Free PDF",
} as const;
export const nav = [
  ["Visit", "/church/visit"],
  ["Listen", "/"],
  ["Beliefs", "/church/beliefs"],
  ["Contact", "/church/contact"],
] as const;
export const gospelLink = ["Bible Way to Heaven", "/church/gospel"] as const;
export const footerLinks = [
  nav[0],
  nav[1],
  ["Ministries", "#ministries"],
  gospelLink,
  ["Anchor Radio on Facebook", "https://www.facebook.com/anchorradio1069fm"],
] as const;
export const phones = [
  ["Church Office", "038-427-5091"],
  ["Pastor", "0998-456-5291"],
  ["Anchor Radio", "0999-962-2239"],
] as const;
