import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/PageHero";
import { scheduleBlocks } from "@/data/content";

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "Underground Kings weekly MMA class lineup for adult and youth programs. Confirm current times when you book a free trial.",
};

export default function SchedulePage() {
  return (
    <>
      <PageHero
        eyebrow="Train All Week"
        title="Class Schedule"
        lead="Adult and youth combat classes across the week—BJJ, boxing, Muay Thai, MMA, and more. Confirm exact start times when you claim your free trial."
        image="/images/hero/boxing-bg.jpg"
        secondaryHref="/faqs"
        secondaryLabel="Training FAQs"
      />

      <section className="section">
        <div className="container">
          <p className="mb-8 max-w-2xl text-sm leading-relaxed text-muted">
            A weekly look at Underground Kings programming. Exact start times rotate—confirm your
            class when you book a free trial or contact the front desk.
          </p>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {scheduleBlocks.map((block) => (
              <div
                key={block.day}
                className="border border-[rgba(198,162,74,0.16)] bg-bg-2 p-5"
              >
                <h2 className="font-display text-3xl text-gold">{block.day}</h2>
                <ul className="mt-4 space-y-3">
                  {block.sessions.map((session) => (
                    <li
                      key={`${block.day}-${session.time}-${session.name}`}
                      className="border-t border-[rgba(244,240,230,0.08)] pt-3"
                    >
                      <p className="text-[0.68rem] uppercase tracking-[0.16em] text-muted">
                        {session.time} · {session.track}
                      </p>
                      <p className="mt-1 text-sm text-ink">{session.name}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-muted">
            *Sparring and competition sessions are not included in free trials.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link href="/free-trial" className="btn">
              Get Current Times
            </Link>
            <Link href="/contact" className="btn btn-ghost">
              Contact Front Desk
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
