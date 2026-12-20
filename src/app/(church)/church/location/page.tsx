import { contactNumber, phoneLink } from "@/src/content/contact";
import type { Metadata } from "next";
import { locationDirectionsPlaceholder } from "@/src/content/placeholders";
export const metadata: Metadata = {
  title: "Directions to Totolan, Dauis",
  alternates: { canonical: "/church/location" },
  description: "Find Bible Baptist Church on Hontanosas Road in Totolan, Dauis, Bohol, Philippines.",
};
export default function Location(){return <><section className="page-hero"><div className="container"><p className="eyebrow light">FIND US IN DAUIS</p><h1>Bible Baptist Church</h1><p>Hontanosas Rd., Zone 1, Totolan, Dauis, Bohol PH 6339</p></div></section><section className="content-section"><div className="container location-inner"><div><h2>Visit us</h2><p>Hontanosas Rd., Zone 1<br/>Totolan, Dauis, Bohol PH 6339</p><p>{locationDirectionsPlaceholder}</p><a className="button button-primary" target="_blank" rel="noopener noreferrer" href="https://maps.google.com/?q=Bible+Baptist+Church+Totolan+Dauis+Bohol">Open in Maps</a><p><a href={phoneLink}>Call {contactNumber}</a></p></div><iframe referrerPolicy="no-referrer-when-downgrade" title="Map showing Bible Baptist Church in Dauis" width="100%" height="320" style={{border:0,borderRadius:14}} loading="lazy" src="https://maps.google.com/maps?q=Totolan%2C%20Dauis%2C%20Bohol&t=&z=14&ie=UTF8&iwloc=&output=embed"/></div></section></>}
