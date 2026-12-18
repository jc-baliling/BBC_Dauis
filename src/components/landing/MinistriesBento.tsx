import Image from "next/image";
import Link from "next/link";
import { ministries as m } from "@/src/content/ministries";
export function MinistriesBento() {
  return (
    <section id="ministries">
      <div className="bounds">
        <div className="split">
          <div>
            <p className="kicker">{m.label}</p>
            <h2>{m.title}</h2>
          </div>
          <p>{m.description}</p>
        </div>
        <div className="ministry-tiles">
          {m.cards.map((card) => (
            <article key={card.photo} className="card">
              <span className="photo-frame">
                <Image
                  src={`/images/ministry-${card.photo}.jpg`}
                  width={800}
                  height={400}
                  sizes="(max-width:767px) 100vw, 50vw"
                  alt={card.title}
                />
              </span>
              <div>
                {"label" in card && <p className="kicker">{card.label}</p>}
                <h3>
                  {"href" in card ? (
                    <Link href={card.href}>{card.title}</Link>
                  ) : (
                    card.title
                  )}
                </h3>
                <p>{card.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
