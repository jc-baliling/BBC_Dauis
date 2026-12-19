import { contactNumber, phoneLink } from "@/src/content/contact";
import Link from "next/link";
import {
  church as c,
  footerLinks,
  nav,
  gospelLink,
} from "@/src/content/landing";
export async function LandingFooter({
  detailed = false,
}: {
  detailed?: boolean;
}) {
  "use cache";
  return (
    <footer>
      <div className="bounds">
        <div className={detailed ? "station-footer" : "split"}>
          <div>
            <Link className="church-brand" href="/church">
              <span aria-hidden="true">B</span>
              {c.fullName}
            </Link>
            {detailed && <p>{c.address}</p>}
          </div>
          {detailed && (
            <div>
              <strong>Call Us</strong>
              <a href={phoneLink}>{contactNumber}</a>
            </div>
          )}
          <nav aria-label="Explore">
            {detailed && <strong>Explore</strong>}
            {(detailed
              ? [...nav, gospelLink, footerLinks[4]]
              : footerLinks
            ).map(([name, url]) => (
              <Link
                href={url}
                key={name}
                {...(url.startsWith("https")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {name}
              </Link>
            ))}
          </nav>
        </div>
        <p>
          © {new Date().getFullYear()} {c.fullName}. {c.welcome}
        </p>
      </div>
    </footer>
  );
}
