import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { faqs } from "@/data/content";

export const metadata: Metadata = {
  title: "FAQs",
  description: "Frequently asked questions about Underground Kings MMA training, gear, and safety.",
};

export default function FaqsPage() {
  return (
    <>
      <PageHero
        eyebrow="Good to Know"
        title="FAQs"
        lead="Answers about memberships, free trials, mat etiquette, gear, and safety at Underground Kings."
        image="/images/hero/mma-center.jpg"
        primaryHref="/free-trial"
        primaryLabel="Start Free Trial"
        secondaryHref="/contact"
        secondaryLabel="Ask a Question"
      />

      <section className="section">
        <div className="container max-w-3xl">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>
                <span>{item.q}</span>
                <span className="text-gold">+</span>
              </summary>
              <p>{item.a}</p>
            </details>
          ))}

          <div className="mt-12 border border-[rgba(198,162,74,0.22)] bg-bg-2 p-8">
            <h2 className="font-display text-3xl">Still have a question?</h2>
            <p className="mt-3 text-sm text-muted">
              Send us a note and our team will follow up.
            </p>
            <Link href="/contact" className="btn mt-5">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
