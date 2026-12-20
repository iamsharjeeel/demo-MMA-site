import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { TrialForm } from "@/components/TrialForm";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: "Free Trial",
  description:
    "Claim one free Underground Kings class—BJJ, Boxing, Muay Thai, Sambo, or youth programs.",
};

export default function FreeTrialPage() {
  return (
    <>
      <PageHero
        eyebrow="No Commitment"
        title="Try It Free"
        lead="Choose one free Underground Kings class. Coached by experienced professionals, including Eddie Alvarez and the UGK team. Open to adults and youth ages 5+."
        image="/images/hero/adult-mma.jpg"
        primaryHref="#trial-form"
        primaryLabel="Claim Your Class"
        secondaryHref="/schedule"
        secondaryLabel="See Schedule"
      />

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <h2 className="section-title font-display">What’s included</h2>
            <ul className="mt-6 space-y-4 text-sm leading-relaxed text-muted">
              <li>
                <span className="text-gold">One free class</span> of your choice: Brazilian
                Jiu-Jitsu, Muay Thai, Sambo, Boxing, or youth programs.
              </li>
              <li>Coached by the Underground Kings team at {site.facility}.</li>
              <li>Open to adults and youth athletes ages 5 and up.</li>
              <li>No commitment. No hidden fees.</li>
              <li>
                Note: BJJ Competition, Open Mat, Sparring, and MMA are not available for free
                trials.
              </li>
            </ul>
            <p className="mt-8 text-sm text-muted">
              {site.address}
              <br />
              <a href={site.phoneHref} className="text-gold hover:text-gold-bright">
                {site.phone}
              </a>
            </p>
          </div>

          <div id="trial-form" className="scroll-mt-28 border border-[rgba(198,162,74,0.22)] bg-bg-2 p-6 md:p-8">
            <h2 className="font-display text-4xl text-ink">Start your free trial</h2>
            <p className="mt-2 mb-6 text-sm text-muted">
              Fill out this form and we’ll help you claim one free class.
            </p>
            <TrialForm variant="trial" />
          </div>
        </div>
      </section>
    </>
  );
}
