import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { TrialForm } from "@/components/TrialForm";
import { site } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Underground Kings MMA at Newtown Performance Institute.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="We’re Here"
        title="Contact Us"
        lead="Questions about programs, memberships, private training, or the fight team? Reach out and our team will get back to you."
        image="/images/hero/mma-section.jpg"
        primaryHref="#contact-form"
        primaryLabel="Send a Message"
        secondaryHref="/free-trial"
        secondaryLabel="Free Trial"
      />

      <section className="section">
        <div className="container grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="section-title font-display">Visit the gym</h2>
            <div className="mt-6 space-y-5 text-sm leading-relaxed text-muted">
              <p>
                <span className="block text-[0.72rem] uppercase tracking-[0.16em] text-gold">
                  Address
                </span>
                <a href={site.mapsUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
                  {site.address}
                </a>
              </p>
              <p>
                <span className="block text-[0.72rem] uppercase tracking-[0.16em] text-gold">
                  Phone
                </span>
                <a href={site.phoneHref} className="hover:text-ink">
                  {site.phone}
                </a>
              </p>
              <p>
                Free on-site parking. Tour the facility before you join—just tell us when you
                submit the form.
              </p>
            </div>
          </div>

          <div
            id="contact-form"
            className="scroll-mt-28 border border-[rgba(198,162,74,0.22)] bg-bg-2 p-6 md:p-8"
          >
            <h2 className="font-display text-4xl">Have a question?</h2>
            <p className="mt-2 mb-6 text-sm text-muted">
              Fill out the form and one of our staff members will be in touch.
            </p>
            <TrialForm variant="contact" />
          </div>
        </div>
      </section>
    </>
  );
}
