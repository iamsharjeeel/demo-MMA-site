"use client";

import { FormEvent, useState } from "react";
import { trialClasses } from "@/data/content";

type Status = "idle" | "loading" | "success" | "error";

export function TrialForm({ variant = "trial" }: { variant?: "trial" | "contact" }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = Object.fromEntries(data.entries());

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, formType: variant }),
      });
      const json = (await res.json()) as { ok?: boolean; message?: string };
      if (!res.ok || !json.ok) {
        throw new Error(json.message || "Something went wrong.");
      }
      setStatus("success");
      setMessage(json.message || "Thanks — we’ll be in touch soon.");
      form.reset();
    } catch (err) {
      setStatus("error");
      setMessage(err instanceof Error ? err.message : "Unable to submit right now.");
    }
  }

  if (status === "success") {
    return (
      <div className="border border-[rgba(198,162,74,0.35)] bg-bg-3 p-8">
        <p className="font-display text-3xl text-gold">You’re on the list</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">{message}</p>
        <button
          type="button"
          className="btn btn-ghost mt-6"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
        >
          Submit another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="name">
            Full name
          </label>
          <input id="name" name="name" required className="input" autoComplete="name" />
        </div>
        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="input"
            autoComplete="email"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="label" htmlFor="phone">
            Phone
          </label>
          <input id="phone" name="phone" className="input" autoComplete="tel" />
        </div>
        <div>
          <label className="label" htmlFor="interest">
            {variant === "trial" ? "Free class interest" : "I’m interested in"}
          </label>
          <select id="interest" name="interest" required className="select" defaultValue="">
            <option value="" disabled>
              Select a class
            </option>
            {trialClasses.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value="Private Training">Private Training</option>
            <option value="UGK Fight Team">UGK Fight Team</option>
            <option value="General Question">General Question</option>
          </select>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="message">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          className="textarea"
          placeholder={
            variant === "trial"
              ? "Tell us about your experience level or preferred days."
              : "How can we help?"
          }
        />
      </div>

      {status === "error" ? (
        <p className="text-sm" style={{ color: "var(--danger)" }}>
          {message}
        </p>
      ) : null}

      <button type="submit" className="btn w-full md:w-auto" disabled={status === "loading"}>
        {status === "loading"
          ? "Sending…"
          : variant === "trial"
            ? "Claim Free Trial"
            : "Send Message"}
      </button>
    </form>
  );
}
