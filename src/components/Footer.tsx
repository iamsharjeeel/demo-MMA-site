import Image from "next/image";
import Link from "next/link";
import { nav, site } from "@/data/content";

export function Footer() {
  return (
    <footer className="border-t border-[rgba(198,162,74,0.18)] bg-bg-2">
      <div className="container grid gap-10 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image
            src="/images/brand/logo-gold.png"
            alt={`${site.brand} logo`}
            width={180}
            height={72}
            className="mb-4 h-14 w-auto"
          />
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            Championship-level MMA coaching in a welcoming, family-oriented environment at{" "}
            {site.facility}.
          </p>
        </div>

        <div>
          <p className="mb-3 font-display text-xl text-gold">Train</p>
          <ul className="space-y-2 text-sm text-muted">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-ink">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/contact" className="hover:text-ink">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="mb-3 font-display text-xl text-gold">Visit</p>
          <p className="text-sm leading-relaxed text-muted">
            <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
              {site.address}
            </a>
            <br />
            <a href={site.phoneHref} className="hover:text-ink">
              {site.phone}
            </a>
          </p>
          <Link href="/free-trial" className="btn mt-5">
            Claim Free Trial
          </Link>
        </div>
      </div>
      <div className="border-t border-[rgba(244,240,230,0.08)] py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} {site.brand} · Demo site for YouTube
      </div>
    </footer>
  );
}
