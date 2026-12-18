"use client";

import { useState } from "react";

const images = [
  { src: "/images/ministry-youth.jpg", title: "A.B.L.E.Youth Fellowship", alt: "Young people gathered outdoors for a youth fellowship." },
  { src: "/images/ministry-radio.jpg", title: "Anchor Radio 106.9 FM", alt: "The broadcast arm of the church, sending preaching, gospel music and Bible teaching accross Bohol and online." },
  { src: "/images/ministry-media.jpg", title: "On Point Media", alt: "Our media ministry producing video, audio and online content that carries the gospel." },
  { src: "/images/ministry-bible-class.jpg", title: "Extension Bible Class", alt: "Teaching Children the Unchanging Word" },
  { src: "/images/ministry-campus.jpg", title: "A.B.L.E. Campus Ministry", alt: "Declaring the Good News of Jesus to the Next Generation of Leaders" },
  { src: "https://images.unsplash.com/photo-1682407186023-12c70a4a35e0?auto=format&fit=crop&w=1470&q=80", title: "A view of nature", alt: "A view of nature" },
];

export function FeaturedImageGallery() {
  const [active, setActive] = useState(0);
  const image = images[active];

  return (
    <div className="featured-gallery" aria-label="Church photo gallery">
      <div
        className="featured-gallery-main"
        role="img"
        aria-label={image.alt}
        style={{ backgroundImage: `url("${image.src}")` }}
      >
        <span className="featured-gallery-caption">
          <span>{image.title}</span>
          <span className="featured-gallery-subtext">{image.alt}</span>
        </span>
      </div>
      <div className="featured-gallery-thumbnails" aria-label="Choose a gallery image">
        {images.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className={`featured-gallery-thumb ${active === index ? "is-active" : ""}`}
            style={{ backgroundImage: `url("${item.src}")` }}
            aria-label={`Show image ${index + 1}: ${item.alt}`}
            aria-pressed={active === index}
            onClick={() => setActive(index)}
          >
            <span>{item.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
