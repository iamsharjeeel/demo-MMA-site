import Image from "next/image";
import Link from "next/link";
import { adultPrograms, site, testimonials, youthPrograms } from "@/data/content";

export default function HomePage() {
  return (
    <>
      <section className="relative isolate min-h-[100svh] overflow-hidden">
        <Image
          src="/images/hero/mma-center.jpg"
          alt="Underground Kings MMA training center"
          fill
          priority
          className="hero-media object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[linear-gradient(105deg,rgba(7,7,7,0.94)_0%,rgba(7,7,7,0.7)_45%,rgba(7,7,7,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,7,7,0.45)_0%,transparent_35%,rgba(7,7,7,0.9)_100%)]" />

        <div className="container relative flex min-h-[100svh] flex-col justify-end pb-20 pt-28">
          <Image
            src="/images/brand/logo-gold.png"
            alt={site.brand}
            width={280}
            height={110}
            className="animate-rise mb-6 h-auto w-[min(280px,70vw)]"
            priority
          />
          <h1 className="animate-rise-delay font-display max-w-4xl text-[clamp(3rem,9vw,6.5rem)] leading-[0.88] text-ink">
            {site.tagline}
          </h1>
          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-[rgba(244,240,230,0.84)] md:text-lg">
            Led by former UFC and Bellator Champion Eddie Alvarez, Underground Kings offers
            world-class MMA coaching in a welcoming, family-oriented environment.
          </p>
          <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
            <Link href="/free-trial" className="btn">
              Start Free Trial
            </Link>
            <Link href="/adults" className="btn btn-ghost">
              Explore Programs
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-[0.75rem] uppercase tracking-[0.24em] text-gold">
              Championship Coaching
            </p>
            <h2 className="section-title font-display">Built for every fighter</h2>
            <p className="section-lead mt-4">
              With access to elite instructors—including 4x welterweight boxing champion Ray
              Robinson—members of all ages benefit from a full suite of classes and
              championship-level instruction.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/coaches" className="btn">
                Meet the Coaches
              </Link>
              <Link href="/schedule" className="btn btn-ghost">
                View Schedule
              </Link>
            </div>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src="/images/hero/mma-section.jpg"
              alt="MMA training"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <hr className="gold-rule container" />

      <section className="section">
        <div className="container">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-[0.75rem] uppercase tracking-[0.24em] text-gold">Adult Programs</p>
            <h2 className="section-title font-display">Ages 14+</h2>
            <p className="section-lead mt-3">
              MMA, Brazilian Jiu Jitsu, Muay Thai, Boxing, and Sambo—structured for beginners through
              professionals.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {adultPrograms.slice(0, 3).map((program, i) => (
              <Link
                key={program.id}
                href={`/adults#${program.id}`}
                className="group relative block aspect-[5/4] overflow-hidden"
              >
                <Image
                  src={program.image}
                  alt={program.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  style={{ animationDelay: `${i * 0.05}s` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="font-display text-3xl text-ink">{program.name}</p>
                  <p className="text-sm text-muted">{program.subtitle}</p>
                </div>
              </Link>
            ))}
          </div>
          <Link href="/adults" className="btn mt-8">
            All Adult Programs
          </Link>
        </div>
      </section>

      <section className="section bg-bg-2">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div className="relative aspect-[16/11] overflow-hidden">
            <Image
              src="/images/hero/youth-mma.jpg"
              alt="Youth MMA training"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
          <div>
            <p className="mb-3 text-[0.75rem] uppercase tracking-[0.24em] text-gold">Youth MMA</p>
            <h2 className="section-title font-display">Confidence for kids</h2>
            <p className="section-lead mt-4">
              Kids ages 5 to 13 train in Brazilian Jiu Jitsu, Boxing, Muay Thai, or our Ninjas
              program—building confidence, discipline, and strength every step of the way.
            </p>
            <ul className="mt-6 space-y-2 text-sm text-muted">
              {youthPrograms.map((p) => (
                <li key={p.id}>
                  <span className="text-gold">{p.name}</span> · {p.ages}
                </li>
              ))}
            </ul>
            <Link href="/youth" className="btn mt-8">
              Explore Youth Programs
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 text-[0.75rem] uppercase tracking-[0.24em] text-gold">Community</p>
            <h2 className="section-title font-display">What members say</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {testimonials.map((t) => (
              <blockquote
                key={t.name}
                className="border-l-2 border-gold bg-bg-3 px-6 py-5"
              >
                <p className="text-sm leading-relaxed text-[rgba(244,240,230,0.88)]">
                  “{t.quote}”
                </p>
                <footer className="mt-4 text-xs uppercase tracking-[0.16em] text-gold">
                  {t.name}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="relative isolate overflow-hidden py-24">
        <Image
          src="/images/hero/adult-mma.jpg"
          alt=""
          fill
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[rgba(7,7,7,0.72)]" />
        <div className="container relative text-center">
          <h2 className="font-display text-[clamp(2.4rem,6vw,4.5rem)] leading-none text-ink">
            Ready to step on the mats?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            Claim one free Underground Kings class. No commitment. No hidden fees.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/free-trial" className="btn">
              Claim Free Trial
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
