import { contactNumber, phoneLink } from "@/src/content/contact";
import type { Metadata } from "next";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
export const metadata: Metadata = {
  title: "Contact Us in Dauis, Bohol",
  alternates: { canonical: "/church/contact" },
  description: "Get in touch with Bible Baptist Church in Dauis, Bohol for questions about worship services or planning a visit.",
};
export default function Contact() { return <><section className="page-hero ocean-hero"><div className="container"><p className="eyebrow light">WE’RE HERE FOR YOU</p><h1>Let’s connect.</h1><p>Have a question or prayer request? Reach out and our church family will be glad to hear from you.</p></div></section><section className="content-section"><div className="container contact-grid"><article className="info-card"><h2>Contact the church</h2><div className="contact-links"><a href={phoneLink}>{contactNumber}</a></div></article><article className="info-card"><h2>Send a message</h2><Suspense fallback={<p>Loading form…</p>}><ContactForm/></Suspense></article></div></section></> }
