import type { Metadata } from "next";
import Link from "next/link";
import { ServiceTimes } from "@/components/service-times";
export const metadata: Metadata = {
  title: "Plan Your Visit",
  alternates: { canonical: "/church/visit" },
  description: "Plan your first visit to Bible Baptist Church in Dauis, Bohol. Find service times and learn what to expect when you arrive.",
};
export default function Visit() { return <><section className="page-hero ocean-hero"><div className="container"><p className="eyebrow light">YOUR FIRST SUNDAY</p><h1>Plan Your Visit</h1><p>Join us Sundays at 10:00 AM in Totolan, Dauis. We look forward to welcoming you.</p><Link className="button button-white" href="/church/location">Get Directions</Link></div></section><section className="content-section"><div className="container"><ServiceTimes/><p className="address-note">Hontanosas Rd., Zone 1, Totolan, Dauis, Bohol PH 6339</p></div></section></> }
