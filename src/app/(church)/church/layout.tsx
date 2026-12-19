import type { Metadata } from "next";
import { Footer, Header } from "@/components/site-shell";
import { ScrollAnimations } from "@/components/scroll-animations";
export const metadata: Metadata = {
  title: {
    default: "Bible Baptist Church | Dauis, Bohol",
    template: "%s | Bible Baptist Church",
  },
  description:
    "Join Bible Baptist Church in Dauis, Bohol for worship, fellowship, and Anchor Radio 106.9FM.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: "Bible Baptist Church",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Hontanosas Rd., Zone 1, Totolan",
      addressLocality: "Dauis",
      addressRegion: "Bohol",
      postalCode: "6339",
      addressCountry: "PH",
    },
    telephone: ["+63384275091", "+639984565291", "+639999622239"],
    openingHours: ["Su 09:00-12:00", "Su 14:30-19:00", "We-Sa 18:00-19:00"],
  };
  return (
    <>
      <Header />
      <main id="main">
        <ScrollAnimations>{children}</ScrollAnimations>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
        }}
      />
    </>
  );
}
