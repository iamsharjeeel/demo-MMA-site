import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { youthPrograms } from "@/data/content";

export const metadata: Metadata = {
  title: "Youth MMA",
  description:
    "Underground Kings youth MMA for ages 5–13: Boxing, Brazilian Jiu Jitsu, Muay Thai, and Ninjas.",
};

export default function YouthPage() {
  return (
    <>
      <PageHero
        eyebrow="Underground Kings · Ages 5–13"
        title="Youth MMA Programs"
        lead="Elite coaching that builds confidence, discipline, and strength—through Brazilian Jiu Jitsu, Boxing, Muay Thai, and our Ninjas program."
        image="/images/hero/youth-mma.jpg"
        secondaryHref="/coaches"
        secondaryLabel="Meet Coaches"
      />

      <section className="section">
        <div className="container">
          <div className="mb-12 max-w-2xl">
            <h2 className="section-title font-display">Explore youth programs</h2>
            <p className="section-lead mt-3">
              Structured, purposeful, technique-driven classes taught by high-level coaches.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {youthPrograms.map((program) => (
              <article key={program.id} id={program.id} className="scroll-mt-28">
                <div className="relative mb-5 aspect-[16/10] overflow-hidden">
                  <Image
                    src={program.image}
                    alt={program.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
                <p className="mb-1 text-[0.72rem] uppercase tracking-[0.2em] text-gold">
                  {program.ages}
                </p>
                <h3 className="font-display text-3xl md:text-4xl">{program.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{program.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-bg-2">
        <div className="container grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="section-title font-display">Anti-bullying at UGK</h2>
            <p className="section-lead mt-4">
              Programs like Jiu Jitsu, Boxing, Wrestling, and MMA empower children to recognize their
              worth, defend themselves, and manage conflict safely—using communication, awareness,
              and early response before bullying escalates.
            </p>
            <Link href="/free-trial" className="btn mt-6">
              Start Youth Trial
            </Link>
          </div>
          <div className="relative aspect-[16/11] overflow-hidden">
            <Image
              src="/images/programs/kids-boxing-2.jpg"
              alt="Youth boxing class"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>
    </>
  );
}
