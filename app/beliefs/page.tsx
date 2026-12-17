import type { Metadata } from "next";
import Link from "next/link";
import { beliefBodyPlaceholder, beliefPlaceholders } from "@/src/content/placeholders";
export const metadata: Metadata = { title: "What We Believe" };
export default function Beliefs() { return <><section className="page-hero ocean-hero"><div className="container"><p className="eyebrow light">OUR FOUNDATION</p><h1>What We Believe</h1><p>Our Statement of Faith will be shared here.</p></div></section><section className="content-section"><div className="container belief-list">{beliefPlaceholders.map((item,index)=><details className="belief-item" key={index}><summary>{item}</summary><p>{beliefBodyPlaceholder}</p></details>)}<Link className="button button-primary" href="/visit">Visit Us This Sunday</Link></div></section></> }
