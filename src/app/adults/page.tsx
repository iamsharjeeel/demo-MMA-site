import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { adultPrograms } from "@/data/content";

export const metadata: Metadata = {
  title: "Adult MMA",
  description:
    "Underground Kings adult programs: MMA, Brazilian Jiu Jitsu, Muay Thai, Boxing, and Sambo for ages 14+.",
};

export default function AdultsPage() {
  return (
    <>
      <PageHero
        eyebrow="Underground Kings · Ages 14+"
        title="Adult MMA Programs"
        lead="Elite coaching and purpose-driven training—whether you’re stepping into the sport for the first time or leveling up your skills."
        image="/images/hero/adult-mma.jpg"
        secondaryHref="/schedule"
        secondaryLabel="Class Schedule"
      />

      <section className="section">
        <div className="container">
          <div className="mb-12 max-w-2xl">
            <h2 className="section-title font-display">Explore our programs</h2>
            <p className="section-lead mt-3">
              A full suite of combat sports under one roof, coached by world-class instructors.
            </p>
          </div>

          <div className="space-y-16">
            {adultPrograms.map((program, index) => (
              <article
                id={program.id}
                key={program.id}
                className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-2"
              >
                <div
                  className={`relative aspect-[16/11] overflow-hidden ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <Image
                    src={program.image}
                    alt={program.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <p className="mb-2 text-[0.72rem] uppercase tracking-[0.2em] text-gold">
                    {program.subtitle}
                  </p>
                  <h3 className="font-display text-4xl text-ink md:text-5xl">{program.name}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">
                    {program.body}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-bg-2">
        <div className="container grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title font-display">UGK Fight Team</h2>
            <p className="section-lead mt-4">
              Interested in being part of the UGK Fight Team? Train alongside dedicated teammates and
              receive personalized coaching as you compete at the highest levels of the sport.
            </p>
            <Link href="/contact" className="btn mt-6">
              Join Our Team
            </Link>
          </div>
          <div>
            <h2 className="section-title font-display">Private Training</h2>
            <p className="section-lead mt-4">
              Elevate your game with personalized private MMA sessions. Our instructors tailor work
              to your goals—striking, grappling, and more—for accelerated progress.
            </p>
            <Link href="/free-trial" className="btn mt-6">
              Book Now
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
