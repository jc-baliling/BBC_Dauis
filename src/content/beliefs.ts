export type Article = { number: string; title: string; text: string };
export type Chapter = {
  number: string;
  id: string;
  label: string;
  title: string;
  articles: [Article, ...Article[]];
};
export const chapters: Chapter[] = [
  {
    number: "I",
    id: "chapter-scripture",
    label: "The Word of God",
    title: "The Word of God",
    articles: [
      {
        number: "01",
        title: "The Scriptures",
        text: "We believe the whole Bible from Genesis 1:1 to Revelation 22:21, as the verbally inspired and infallible Word of God.",
      },
    ],
  },
  {
    number: "II",
    id: "chapter-christ",
    label: "Jesus Christ",
    title: "The Person & Work of Jesus Christ",
    articles: [
      {
        number: "02",
        title: "Virgin Birth & Deity",
        text: "We believe Jesus Christ was born of Mary the Virgin, and is the Son of God, and God the Son.",
      },
      {
        number: "03",
        title: "Substitutionary Death",
        text: "We believe that Christ died for our sins according to the scriptures, the just for the unjust that he might bring us to God.",
      },
      {
        number: "04",
        title: "Bodily Resurrection",
        text: "We believe that He rose from the grave the third day according to the Scriptures.",
      },
      {
        number: "05",
        title: "Our Great High Priest",
        text: "We believe the He, only, is the great High Priest, and we need not the intercession of any man, but that Christ ever liveth to make intercession for us.",
      },
      {
        number: "06",
        title: "His Visible Second Coming",
        text: "We believe that Christ will come again in Person, bodily, visibly, to establish His Kingdom on the earth.",
      },
    ],
  },
  {
    number: "III",
    id: "chapter-salvation",
    label: "Salvation & Baptism",
    title: "Salvation & Believer’s Baptism",
    articles: [
      {
        number: "07",
        title: "The New Birth",
        text: "We believe that in order to be saved the soul must be born again, “Ye Must Be Born Again”.",
      },
      {
        number: "08",
        title: "Immersion in Water",
        text: "We believe that every truly born again soul should declare his faith by the act of baptism (Immersion in water) setting forth the Lord’s death, burial and resurrection.",
      },
    ],
  },
  {
    number: "IV",
    id: "chapter-church",
    label: "The Local Church",
    title: "The Local Church",
    articles: [
      {
        number: "09",
        title: "Our Mission",
        text: "We believe that the church is a body of baptized believers whose only mission is, not to “Reform The World” but to preach and teach the Gospel of salvation to the individual soul.",
      },
    ],
  },
];
