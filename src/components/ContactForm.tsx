"use client";

import { useState } from "react";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { EMAIL, waLink } from "@/lib/site";

type State = "idle" | "sending" | "sent" | "slow" | "error";

export default function ContactForm() {
  const [state, setState] = useState<State>("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    setState("sending");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 10000);
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${EMAIL}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          ...form,
          _subject: `New Portfolio Inquiry from ${form.name}`,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok || data?.success === false || data?.success === "false") {
        throw new Error("send failed");
      }
      setState("sent");
      setForm({ name: "", email: "", message: "" });
    } catch (err) {
      // FormSubmit sometimes delivers the email but responds very slowly.
      // After 10s, stop the endless "Sending…" state and offer WhatsApp.
      setState(err instanceof DOMException && err.name === "AbortError" ? "slow" : "error");
    } finally {
      window.clearTimeout(timer);
    }
  };

  if (state === "sent") {
    return (
      <div className="flex flex-col items-center gap-3 rounded-3xl border border-emerald-200 bg-emerald-50 p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-emerald-500" />
        <h3 className="text-xl font-extrabold text-zinc-900">Message sent successfully</h3>
        <p className="text-zinc-600">Thank you! I will review your message and get back to you within 24 hours.</p>
      </div>
    );
  }

  const input =
    "w-full rounded-xl border border-zinc-300 bg-white px-4 py-3.5 text-base text-zinc-900 placeholder-zinc-400 outline-none transition focus:border-purple-500 focus:ring-2 focus:ring-purple-200";
  const label = "mb-1.5 block text-sm font-bold text-zinc-800";

  return (
    <form onSubmit={submit} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-xl shadow-zinc-200/60 sm:p-8">
      <div className="space-y-5">
        <div>
          <label htmlFor="name" className={label}>Your name</label>
          <input id="name" required value={form.name} placeholder="e.g. Priya Sharma"
            onChange={(e) => setForm({ ...form, name: e.target.value })} className={input} />
        </div>
        <div>
          <label htmlFor="email" className={label}>Email address</label>
          <input id="email" type="email" required value={form.email} placeholder="e.g. priya@company.com"
            onChange={(e) => setForm({ ...form, email: e.target.value })} className={input} />
        </div>
        <div>
          <label htmlFor="message" className={label}>What do you need?</label>
          <textarea id="message" required rows={4} value={form.message}
            placeholder="Website for my salon / 10 reels a month / anything else…"
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className={`${input} resize-none`} />
        </div>

        {state === "slow" && (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-800" role="status">
            <p>Your inquiry may already have been received — the email service is taking longer than usual to confirm.</p>
            <a
              href={waLink(`Hi Vishal, I just sent an inquiry from your website.\n\nName: ${form.name}\nEmail: ${form.email}\nWhat I need: ${form.message}`)}
              target="_blank" rel="noreferrer"
              className="mt-3 inline-flex rounded-lg bg-emerald-600 px-4 py-2 font-bold text-white hover:bg-emerald-500"
            >
              Also send it on WhatsApp
            </a>
          </div>
        )}

        {state === "error" && (
          <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700" role="alert">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
            <span>Sorry, the message could not be sent. Please try again — or reach me instantly on WhatsApp or Instagram using the buttons beside this form.</span>
          </div>
        )}

        <button type="submit" disabled={state === "sending"}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-4 text-base font-bold text-white transition hover:bg-purple-500 disabled:opacity-60">
          {state === "sending" ? "Sending…" : "Send inquiry"} <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </form>
  );
}
