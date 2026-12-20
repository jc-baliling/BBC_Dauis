import type { Metadata } from "next";
import Link from "next/link";
import { DownloadForm } from "@/components/download-form";
import { gospelSteps } from "@/src/content/placeholders";
export const metadata: Metadata = {
  title: "The Bible Way to Heaven",
  alternates: { canonical: "/church/gospel" },
  description: "Explore what the Bible teaches about sin, forgiveness and salvation through Jesus Christ with Bible Baptist Church in Dauis, Bohol.",
};
export default function Gospel() { return <><section className="page-hero"><div className="container"><p className="eyebrow light">GOOD NEWS FOR YOU</p><h1>The Bible Way to Heaven</h1><p>God loves you and offers new life through Jesus Christ.</p></div></section><section className="content-section"><div className="container"><div className="content-grid three-grid">{gospelSteps.map(step=><article className="info-card" key={step.number}><p className="eyebrow">STEP {step.number}</p><h2>{step.title}</h2><p>{step.body}</p></article>)}</div><div className="content-grid gospel-actions"><article className="info-card"><h2>Talk with us</h2><p>We would be glad to listen and answer your questions.</p><Link className="button button-primary" href="/church/contact?type=decision">I prayed this prayer, talk to me</Link></article><article className="info-card"><h2>Your New Life In Christ</h2><DownloadForm/></article></div></div></section></> }
