import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { coaches } from "@/data/content";

export const metadata: Metadata = {
  title: "Coaches",
  description:
    "Meet the Underground Kings MMA coaching staff led by Eddie Alvarez, plus BJJ, boxing, and Sambo specialists.",
};

export default function CoachesPage() {
  return (
    <>
      <PageHero
        eyebrow="World-Class Instruction"
        title="MMA Coaching Staff"
        lead="Championship coaches who bring decades of real martial arts and competitive experience to every class."
        image="/images/hero/coaching.jpg"
        primaryHref="/free-trial"
        primaryLabel="Train With Us"
        secondaryHref="/adults"
        secondaryLabel="Adult Programs"
      />

      <section className="section">
        <div className="container grid gap-10 md:grid-cols-2">
          {coaches.map((coach) => (
            <article key={coach.name} className="border border-[rgba(198,162,74,0.16)] bg-bg-2">
              <div className="relative aspect-[16/11] overflow-hidden">
                <Image
                  src={coach.image}
                  alt={coach.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="p-6">
                <p className="text-[0.72rem] uppercase tracking-[0.2em] text-gold">{coach.role}</p>
                <h2 className="mt-2 font-display text-4xl">{coach.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted">{coach.bio}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="container mt-12 text-center">
          <Link href="/contact" className="btn">
            Ask About Private Coaching
          </Link>
        </div>
      </section>
    </>
  );
}
