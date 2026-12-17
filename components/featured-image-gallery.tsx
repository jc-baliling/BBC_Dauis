"use client";

import { useState } from "react";

const images = [
  { src: "/img/YP.jpg", title: "Youth Fellowship", alt: "Young people gathered outdoors for a youth fellowship." },
  { src: "https://images.unsplash.com/photo-1499696010180-025ef6e1a8f9?auto=format&fit=crop&w=1470&q=80", title: "A welcoming place", alt: "A quiet, welcoming interior" },
  { src: "https://images.unsplash.com/photo-1432462770865-65b70566d673?auto=format&fit=crop&w=1950&q=80", title: "Peaceful surroundings", alt: "A peaceful landscape" },
  { src: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1470&q=80", title: "Beauty in creation", alt: "A mountain lake surrounded by trees" },
  { src: "https://images.unsplash.com/photo-1518623489648-a173ef7824f3?auto=format&fit=crop&w=1470&q=80", title: "A quiet moment", alt: "A calm outdoor scene" },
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
        <span className="featured-gallery-caption"><span>{image.title}</span><span className="featured-gallery-subtext">Through worship, Bible study, music, and fellowship, our ministries help people grow in faith and connect with the church family.</span></span>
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
