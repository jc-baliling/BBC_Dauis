import Link from "next/link";
import { church as c, footerLinks } from "@/src/content/landing";
export async function LandingFooter() {
  "use cache";
  return (
    <footer>
      <div className="bounds">
        <div className="split">
          <Link className="church-brand" href="/">
            <span aria-hidden="true">B</span>
            {c.fullName}
          </Link>
          <nav>
            {footerLinks.map(([name, url]) => (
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
