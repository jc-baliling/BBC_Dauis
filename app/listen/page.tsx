import type { Metadata } from "next";
import { ArrowUpRight, Clock3, Mic2 } from "lucide-react";
import Link from "next/link";
import { ListenLiveButton } from "@/src/components/player/ListenLiveButton";
import { radioSchedule } from "@/src/content/radio";
import { radioStory } from "@/src/content/placeholders";
export const metadata: Metadata = { title: "Listen Live", description: "Listen to Anchor Radio 106.9FM online." };
const facebook = "https://www.facebook.com/anchorradio1069fm";
const services = [["1 · On the radio", "FM 106.9", "Tune any FM radio to 106.9 in Bohol."], ["2 · Online", "Choose Listen Live, then press play", "Listen on your phone or computer, wherever you are."], ["3 · On Facebook", "Anchor Radio 106.9FM", "Follow our page for programs and updates."]];
export default function Listen() { return <>
  <section className="page-hero listen-hero"><div className="container"><div className="listen-hero-copy"><p className="eyebrow light">THE RADIO MINISTRY OF BIBLE BAPTIST CHURCH</p><h1>Anchor Radio 106.9FM</h1><p>The best Christian music in Bohol — on the air across Bohol from Tagbilaran City, Bohol, and streaming online for Boholanos anywhere in the world.</p></div><div className="radio-card"><div className="radio-top"><span className="live-pill"><i/> LIVE RADIO</span><span>106.9 FM</span></div><h2>Anchor Radio</h2><ListenLiveButton className="button caster-live"/></div></div></section>
  <section className="content-section" aria-labelledby="programs-title">
    <div className="container">
      <div className="program-heading">
        <h2 id="programs-title">Programs Through the Week</h2>
        <a href={facebook} target="_blank" rel="noopener noreferrer">
          Full schedule on Facebook <ArrowUpRight size={18} aria-hidden="true" />
        </a>
      </div>
      <div className="program-list">
        {radioSchedule.filter(({ program }) => program !== "[Program name]").map(({ program, host, time }) => (
          <article className="program-row" key={`${program}-${time}`}>
            <span className="program-icon"><Mic2 aria-hidden="true" /></span>
            <div>
              <h3>{program}</h3>
              {host !== "[Host name]" && <p>{host}</p>}
            </div>
            <span className="program-time">
              <Clock3 size={17} aria-hidden="true" />
              {time.replace(" · [Time]", "")}
            </span>
          </article>
        ))}
      </div>
    </div>
  </section>
  <section className="content-section soft-section"><div className="container"><p className="eyebrow">LISTEN WHEREVER YOU ARE</p><h2>Three Ways to Tune</h2><div className="content-grid three-grid">{services.map(([title,subtitle,body])=><article className="info-card" key={title}><p className="eyebrow">{title}</p><h3>{subtitle}</h3><p>{body}</p>{title.includes("Facebook")&&<a className="text-link" href={facebook} target="_blank" rel="noopener noreferrer">Open Facebook</a>}</article>)}</div></div></section>
  <section className="content-section"><div className="container story-grid"><div><p className="eyebrow">OUR STORY</p><h2>Our Story</h2><p>{radioStory.opening}</p><p>{radioStory.details}</p></div><aside className="radio-story-card"><span>Anchor Radio</span><strong>106.9FM</strong><p>{radioStory.year} · {radioStory.coverage}</p><a href="tel:+639999622239">0999-962-2239</a></aside></div></section>
  <section className="content-section soft-section"><div className="container content-grid"><article className="info-card"><h2>Join us in person</h2><p>Sunday worship begins at 10:00 AM in Totolan, Dauis.</p><Link className="button button-primary" href="/visit">Plan Your Visit</Link></article><article className="info-card"><h2>Call the radio team</h2><p>Get in touch with Anchor Radio 106.9FM.</p><a className="button button-primary" href={facebook} target="_blank" rel="noopener noreferrer">Message on Facebook</a></article></div></section>
</> }
