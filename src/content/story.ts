export const story = {
  hero: {
    pill: "Our Story · Dauis, Bohol",
    title: "A Voice of Faith Across Bohol",
    intro:
      "Every broadcast that goes out on Anchor Radio 106.9 carries forward a vision that began decades ago in the heart of Dauis, Bohol. Our station is a living testament to God’s faithfulness and the lifelong ministry of our pioneer pastor, the late Pastor Richard Casicas Famador.",
    listen: "Listen Live 106.9 FM",
    journey: "Read the Journey",
  },
  memorial: {
    label: "In Loving Memory · Pioneer Pastor",
    name: "Pastor Richard Casicas Famador",
    note: "Called home to be with the Lord · September 26, 2020",
    alt: "Portrait of the late Pastor Richard Casicas Famador, pioneer pastor",
  },
  milestones: [
    {
      icon: "Church",
      label: "Early 1980s",
      title: "Pioneered in Totolan, Dauis",
    },
    {
      icon: "Radio",
      label: "2019 Launch",
      title: "Bohol’s First Christian FM",
    },
    {
      icon: "Globe",
      label: "Continuing Today",
      title: "On Air & Online Worldwide",
    },
  ],
  section: {
    label: "Heritage & Mission",
    title: "From Dauis to the Airwaves",
    summary:
      "Four decades of ministry, Christian education, and Gospel broadcasting across Bohol and beyond.",
  },
  chapters: [
    {
      number: "01",
      variant: "text-left",
      label: "Early 1980s · Totolan, Dauis",
      title: "Answering the Call in Dauis",
      paragraphs: [
        "In the early 1980s, Pastor Richard Famador answered God’s call to establish a local lighthouse for the Gospel in Bohol. Along Hontanosas Road in Totolan, Dauis, he pioneered the work of Bible Baptist Church—built upon the true Founder and Cornerstone, Jesus Christ—nurturing a congregation rooted in biblical truth, community service, and unwavering faith.",
        "Understanding that lasting ministry reaches every generation, Pastor Richard also dedicated himself to Christian education. Under his pastoral leadership, the church established what is now the Landmark Baptist Christian Academy, equipping young minds in Bohol with both academic excellence and strong spiritual values.",
      ],
      image: "ministry-campus",
      alt: "Students gathered on the campus in Totolan, Dauis",
      caption:
        "Bible Baptist Church & Landmark Baptist Christian Academy · Totolan, Dauis",
    },
    {
      number: "02",
      variant: "image-left",
      label: "2019 · Anchor Radio 106.9",
      title: "Launching Bohol’s First Christian FM Station",
      paragraphs: [
        "Never one to stop looking for new ways to share the message of hope, Pastor Richard prayed for a way to reach beyond the four walls of the church. In 2019, the Lord brought that vision to reality with the launch of Anchor Radio 106.9—Bohol’s very first Christian and digital FM radio station.",
        "Broadcasting from Dauis and streaming online, the station was started to bring uplifting music, sound preaching, and encouragement straight into the homes, vehicles, and workplaces of listeners across the province and around the world.",
      ],
      image: "ministry-radio",
      alt: "Broadcast team gathered around the microphones and mixing desk in the radio studio",
      caption:
        "Anchor Radio 106.9 Studio · Bohol’s first Christian & digital FM",
    },
    {
      number: "03",
      variant: "feature",
      label: "Continuing the Mission",
      title: "A Legacy That Lives On",
      paragraphs: [
        "Though Pastor Richard went home to be with the Lord on September 26, 2020, his passion for souls and his commitment to serving Christ continue to guide everything we do. Today, under the pastoral leadership of his son, Pastor James O. Famador, alongside a dedicated team of broadcasters and church members, the mission remains unchanged.",
        "Every song played and every message preached on 106.9 FM is a continuation of the work God began through Pastor Richard—a landmark of faith standing strong for Bohol and beyond.",
      ],
      image: "hero-congregation",
      alt: "Bible Baptist Church congregation gathered in Dauis",
      caption: null,
    },
  ],
  legacy: {
    name: "Pastor James O. Famador",
    note: "Continuing the ministry & broadcast team in Dauis, Bohol",
    listen: "Listen Live on 106.9 FM",
  },
  city: "Dauis, Bohol",
} as const;
export type Chapter = (typeof story.chapters)[number];
