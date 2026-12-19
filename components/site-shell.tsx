"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";
import { trackChurchEvent } from "@/lib/analytics";

import { MobileHeader } from "@/src/components/church/landing/MobileHeader";
import { nav as links } from "@/src/content/landing";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { const update = () => setScrolled(window.scrollY > 32); update(); window.addEventListener("scroll", update, { passive: true }); return () => window.removeEventListener("scroll", update); }, []);
  return <>
    <MobileHeader />
    <header className={`site-header ${scrolled ? "is-scrolled" : "is-top"}`}><div className="container header-inner"><Link href="/church" className="brand"><span className="brand-mark">B</span><span>Bible Baptist Church<small>Dauis, Bohol</small></span></Link><nav className="desktop-nav" aria-label="Main navigation">{links.map(([label, href]) => <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>{label}</Link>)}</nav><Link onClick={()=>trackChurchEvent("plan_visit_click")} className="button button-white header-cta" href="/church/visit">Plan Your Visit</Link></div></header>
  </>
}

export function Footer() { if (["/church", "/", "/church/beliefs"].includes(usePathname())) return null; return <footer className="footer"><div className="container footer-grid footer-three"><div><Link href="/church" className="brand footer-brand"><span className="brand-mark">B</span><span>Bible Baptist Church<small>Dauis, Bohol</small></span></Link><p>Hontanosas Rd., Zone 1<br/>Totolan, Dauis, Bohol PH 6339</p></div><div><b>Call us</b><a href="tel:+63384275091">Church: 038-427-5091</a><a href="tel:+639984565291">Pastor: 0998-456-5291</a><a href="tel:+639999622239">Anchor Radio: 0999-962-2239</a></div><div><b>Explore</b>{links.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Link href="/church/gospel">Bible Way to Heaven</Link><a href="https://www.facebook.com/anchorradio1069fm" target="_blank" rel="noopener noreferrer">Anchor Radio on Facebook</a></div></div><div className="container copyright">© 2026 Bible Baptist Church, Dauis. All are welcome.</div></footer> }
