import Image from "next/image";
import Link from "next/link";

type Props = {
  eyebrow?: string;
  title: string;
  lead: string;
  image: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function PageHero({
  eyebrow,
  title,
  lead,
  image,
  primaryHref = "/free-trial",
  primaryLabel = "Free Trial",
  secondaryHref,
  secondaryLabel,
}: Props) {
  return (
    <section className="relative isolate min-h-[72vh] overflow-hidden">
      <Image
        src={image}
        alt=""
        fill
        priority
        className="hero-media object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,7,7,0.92)_0%,rgba(7,7,7,0.72)_48%,rgba(7,7,7,0.35)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.35)_0%,rgba(7,7,7,0.15)_40%,rgba(7,7,7,0.88)_100%)]" />

      <div className="container relative flex min-h-[72vh] flex-col justify-end pb-16 pt-28">
        {eyebrow ? (
          <p className="animate-rise mb-3 text-[0.75rem] uppercase tracking-[0.28em] text-gold">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="animate-rise-delay font-display max-w-4xl text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.9] text-ink">
          {title}
        </h1>
        <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[rgba(244,240,230,0.82)] md:text-lg">
          {lead}
        </p>
        <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
          <Link href={primaryHref} className="btn">
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link href={secondaryHref} className="btn btn-ghost">
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
