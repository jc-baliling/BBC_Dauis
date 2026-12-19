import type { Metadata } from "next";
import { Inter, Work_Sans } from "next/font/google";
import "./globals.css";
import "./landing.css";
import { CasterDockProvider } from "@/src/components/player/CasterDock";
import { Toaster } from "sonner";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const work = Work_Sans({ variable: "--font-worksans", subsets: ["latin"] });
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_URL
        ? "https://" + process.env.VERCEL_URL
        : "http://localhost:3000"),
  ),
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${work.variable}`}>
      <body>
        <CasterDockProvider>
          <a className="skip-link" href="#main">
            Skip to content
          </a>
          {children}
          <Toaster richColors />
        </CasterDockProvider>
      </body>
    </html>
  );
}
