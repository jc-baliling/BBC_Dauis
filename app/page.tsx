import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Radio } from "lucide-react";
import { PlayRadio } from "@/components/site-shell";
import { ServiceTimes } from "@/components/service-times";
import { TrackedAnchor, TrackedLink } from "@/components/tracked-link";
import { FeaturedImageGallery } from "@/components/featured-image-gallery";
export default function Home() { return <>
  <section className="hero"><div className="container hero-grid"><div className="hero-copy"><p className="eyebrow light">BIBLE BAPTIST CHURCH, BOHOL, PHILIPPINES</p><h1>Striving together for the faith of the gospel.</h1><p className="hero-lede">Join us Sundays at 9:30 AM in Totolan, Dauis, or listen live on Anchor Radio 106.9FM.</p><div className="hero-actions"><TrackedLink event="plan_visit_click" className="button button-white" href="/visit">Plan Your Visit <ArrowRight/></TrackedLink><Link className="button button-outline-light" href="/listen">Listen Live <Radio/></Link></div></div></div></section>
  <section className="content-section player-overlap"><div className="container"><div className="home-player"><div className="home-player-brand"><Image src="/img/anchor-radio-logo.png" alt="Anchor Radio 106.9FM logo" width={180} height={150} sizes="(max-width: 760px) 150px, 180px" className="home-player-logo"/><span>Bible Baptist Church · Dauis</span></div><div className="home-player-control"><PlayRadio/></div></div></div></section>
  <section className="content-section"><div className="container"><p className="eyebrow">OUR MINISTRIES</p><h2>Ministries of the church</h2><FeaturedImageGallery/></div></section>
  <section className="content-section soft-section"><div className="container"><p className="eyebrow">YOUR FIRST VISIT</p><h2>New here? Here is what to expect.</h2><div className="content-grid three-grid">{[["Come as you are", "Youâ€™ll find a welcoming church family and a place to worship."], ["Find us easily", "We meet on Hontanosas Road in Totolan, Dauis."], ["Say hello first", "Call us if you have questions before your visit."]].map(([title,body])=><article className="info-card" key={title}><h3>{title}</h3><p>{body}</p></article>)}</div></div></section>
  <section className="gospel-band"><div className="container band-inner"><div><p className="eyebrow light">YOUR NEW LIFE IN CHRIST</p><h2>Discover the hope of Jesus.</h2><p>Learn about the Bibleâ€™s message of salvation.</p></div><Link className="button button-white" href="/gospel">Download Free PDF <ArrowRight/></Link></div></section>
  <section className="content-section"><div className="container"><p className="eyebrow">WORSHIP WITH US</p><h2>Service Times</h2><ServiceTimes/></div></section>
  <section className="content-section soft-section"><div className="container location-inner"><div><p className="eyebrow">COME SAY HELLO</p><h2>We’d love to welcome you.</h2><p>Hontanosas Rd., Zone 1, Totolan, Dauis, Bohol PH 6339</p><div className="hero-actions"><TrackedLink event="directions_click" className="button button-primary" href="/location">Get Directions</TrackedLink><TrackedAnchor event="call_click" className="button button-outline-blue" href="tel:+63384275091">Call 038-427-5091</TrackedAnchor></div></div><iframe title="Map showing Bible Baptist Church in Dauis" width="100%" height="320" style={{border:0,borderRadius:14}} loading="lazy" src="https://maps.google.com/maps?q=Totolan%2C%20Dauis%2C%20Bohol&t=&z=14&ie=UTF8&iwloc=&output=embed"/></div></section>
</> }




