"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ListenLiveButton } from "@/src/components/player/ListenLiveButton";
import { Menu, X, Radio, MapPin, Phone } from "lucide-react";
import { trackChurchEvent } from "@/lib/analytics";

const links = [["Visit", "/visit"], ["Listen", "/listen"], ["Beliefs", "/beliefs"], ["Contact", "/contact"]];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 32); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  if (usePathname() === "/") return null;
  return <header className={`site-header ${scrolled ? "is-scrolled" : "is-top"}`}><div className="container header-inner"><Link href="/" className="brand"><span className="brand-mark">B</span><span>Bible Baptist Church<small>Dauis, Bohol</small></span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}</nav><Link onClick={()=>trackChurchEvent("plan_visit_click")} className="button button-white header-cta" href="/visit">Plan Your Visit</Link><button className="menu-button" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button></div>{open && <nav className="mobile-nav">{links.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} href={href}>{label}</Link>)}<Link href="/gospel" onClick={() => setOpen(false)}>Bible Way to Heaven</Link><Link href="/visit" onClick={()=>{setOpen(false);trackChurchEvent("plan_visit_click")}}>Plan Your Visit</Link></nav>}</header>
}

export function Footer() { if (usePathname() === "/") return null; return <footer className="footer"><div className="container footer-grid footer-three"><div><Link href="/" className="brand footer-brand"><span className="brand-mark">B</span><span>Bible Baptist Church<small>Dauis, Bohol</small></span></Link><p>Hontanosas Rd., Zone 1<br/>Totolan, Dauis, Bohol PH 6339</p></div><div><b>Call us</b><a href="tel:+63384275091">Church: 038-427-5091</a><a href="tel:+639984565291">Pastor: 0998-456-5291</a><a href="tel:+639999622239">Anchor Radio: 0999-962-2239</a></div><div><b>Explore</b>{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/gospel">Bible Way to Heaven</Link><a href="https://www.facebook.com/anchorradio1069fm" target="_blank" rel="noopener noreferrer">Anchor Radio on Facebook</a></div></div><div className="container copyright">© 2026 Bible Baptist Church, Dauis. All are welcome.</div></footer> }

export function MobileBar() { return <nav className="mobile-bar" aria-label="Quick actions"><ListenLiveButton><Radio/>Listen</ListenLiveButton><a onClick={()=>trackChurchEvent("call_click")} href="tel:+63384275091"><Phone/>Call</a><Link onClick={()=>trackChurchEvent("directions_click")} href="/location"><MapPin/>Directions</Link></nav> }
