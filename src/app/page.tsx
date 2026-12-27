import Image from "next/image";
import {
  Globe, Clapperboard, MessageCircle, Mail, ArrowUpRight,
  MonitorSmartphone, Zap, Search, Captions, Music2, Sparkles,
  GraduationCap, MapPin, Briefcase,
} from "lucide-react";
import Hero from "@/components/Hero";
import ContactForm from "@/components/ContactForm";
import Chatbot from "@/components/Chatbot";
import VideoGallery from "@/components/VideoGallery";
import { waLink, INSTAGRAM, LINKEDIN, EMAIL_LINK } from "@/lib/site";

const WEB_PROJECTS = [
  {
    title: "VP Digital — this website",
    kind: "Portfolio · VP Digital",
    desc: "My own freelance site. The rotating hero you just scrolled through is built frame-by-frame in code — no video file, pure interactive frontend.",
    href: "https://vishal-psi-sand.vercel.app",
    cta: "View live site",
  },
  {
    title: "Vishal's Portfolio",
    kind: "",
    desc: "My engineering portfolio — projects, skills and background in a fast, modern single-page site.",
    href: "https://vishal-portfolio-xi-eight.vercel.app/",
    cta: "View live site",
  },
  {
    title: "Aishwarya's Portfolio",
    kind: "Model Portfolio Website · Live Site",
    desc: "A clean model portfolio website designed and built to showcase her work beautifully.",
    href: "https://aishwarya-portfolio-two-chi.vercel.app",
    cta: "View live site",
  },
];

const VIDEOS: { title: string; kind: string; desc: string; src: string; poster?: string; vertical?: boolean }[] = [
  { title: "Cinematic Model Shoot", kind: "Model shoot · Visual storytelling", desc: "High-fashion aesthetic, beat-synced cuts and premium colour grading.", src: "/videos/full_01.mp4", poster: "/videos/poster_full_01.jpg", vertical: true },
  { title: "Dynamic Motion Graphics", kind: "Motion design", desc: "Kinetic typography, logo animation and energetic pacing for ads.", src: "/videos/full_02.mp4", poster: "/videos/poster_full_02.jpg" },
  { title: "Creative Showcase Video", kind: "Promotional · Creative edits", desc: "Fluid sequences and smooth pacing that present a brand immersively.", src: "/videos/full_03.mp4", poster: "/videos/poster_full_03.jpg" },
  { title: "Creative Production Reel", kind: "Production · Cinematic clips", desc: "A fast, music-synced compilation of cinematic production highlights.", src: "/videos/1000291866.mp4", poster: "/videos/poster_1000291866.jpg" },
  { title: "Batch 2023 — College Farewell Film", kind: "College film · Cinematic edit", desc: "A cinematic farewell film for the Batch of 2023, shot on campus with title graphics and colour grading.", src: "/videos/edit_05.mp4", poster: "/videos/poster_edit_05.jpg" },
  { title: "Temple Festival Film", kind: "Festival · Devotional coverage", desc: "Temple festival coverage — rituals, garlands and the chariot procession, edited into a devotional film.", src: "/videos/edit_06.mp4", poster: "/videos/poster_edit_06.jpg" },
  { title: "LINEVA — Deepavali Saree Reel", kind: "Brand reel · Fashion", desc: "A Deepavali saree reel for LINEVA — festive styling, outdoor shoot and a clean brand finish.", src: "/videos/edit_07.mp4", poster: "/videos/poster_edit_07.jpg", vertical: true },
];

const STEPS = [
  { n: "1", title: "Message me", desc: "Tap WhatsApp and tell me what you need — website, reels, or both. No forms, no jargon." },
  { n: "2", title: "I build it", desc: "You get a preview link to check on your own phone. We fix anything you don't like." },
  { n: "3", title: "You go live", desc: "Your website launches / your reels are ready to post. Support continues after delivery." },
];

function SectionHead({ eyebrow, title, sub, dark }: { eyebrow: string; title: string; sub: string; dark?: boolean }) {
  return (
    <div className="mb-10 max-w-2xl sm:mb-14">
      <p className={`mb-3 text-sm font-bold uppercase tracking-[0.2em] ${dark ? "text-purple-300" : "text-purple-600"}`}>{eyebrow}</p>
      <h2 className={`text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl ${dark ? "text-white" : "text-zinc-900"}`}>{title}</h2>
      <p className={`mt-4 text-lg ${dark ? "text-zinc-300" : "text-zinc-600"}`}>{sub}</p>
    </div>
  );
}

function QuoteCTA({ dark, title, text, waMsg }: { dark?: boolean; title: string; text: string; waMsg: string }) {
  return (
    <div className={`flex flex-col items-start justify-between gap-6 rounded-3xl border p-7 sm:p-9 md:flex-row md:items-center ${
      dark ? "border-zinc-800 bg-zinc-900/60" : "border-purple-200 bg-purple-600 text-white shadow-2xl shadow-purple-600/25"
    }`}>
      <div className="max-w-2xl">
        <h3 className={`text-2xl font-black sm:text-3xl ${dark ? "text-white" : "text-white"}`}>{title}</h3>
        <p className={`mt-2 text-lg ${dark ? "text-zinc-300" : "text-purple-50"}`}>{text}</p>
      </div>
      <a href={waLink(waMsg)} target="_blank" rel="noopener noreferrer"
        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 font-bold text-zinc-900 transition hover:brightness-110">
        <MessageCircle className="h-5 w-5" /> Ask for a quote on WhatsApp
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <main className="bg-[#faf7f2] font-sans text-zinc-900">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[#0b0b10]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-12 lg:px-10">
          <a href="#" className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="VP Digital logo" width={36} height={36} className="rounded-lg border border-white/15" />
            <span className="text-base font-black uppercase tracking-widest text-white">VP Digital</span>
          </a>
          <nav className="hidden items-center gap-7 text-[15px] font-semibold text-zinc-200 md:flex">
            <a href="#websites" className="transition hover:text-purple-300">Websites</a>
            <a href="#editing" className="transition hover:text-purple-300">Video Editing</a>
            <a href="#about" className="transition hover:text-purple-300">About</a>
            <a href="#contact" className="transition hover:text-purple-300">Contact</a>
          </nav>
          <a href={waLink("Hi Vishal! I saw your VP Digital website.")}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-zinc-900 transition hover:brightness-110 sm:px-5">
            <MessageCircle className="h-4 w-4" /> WhatsApp
          </a>
        </div>
      </header>

      <Hero />

      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-10 text-center sm:px-12 lg:px-10 lg:grid-cols-4">
          {[
            ["2-in-1", "Websites + reels from one person"],
            ["Fast", "Reels in 24–48 hrs, sites in ~5–10 days"],
            ["Phone-first", "Designed for how your customers browse"],
            ["Direct", "You talk to me, not an agency"],
          ].map(([big, small]) => (
            <div key={big}>
              <p className="text-2xl font-black text-purple-700 sm:text-3xl">{big}</p>
              <p className="mt-1 text-sm text-zinc-600">{small}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="websites" className="scroll-mt-20">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-12 lg:px-10 sm:py-24">
          <SectionHead eyebrow="Door 1 · Web Development" title="A website that brings you customers"
            sub="For salons, shops, clinics, creators and local businesses. WhatsApp button on every page, and a design your customers understand in 5 seconds." />
          <div className="mb-12 grid gap-5 sm:grid-cols-3">
            {[
              [MonitorSmartphone, "Works on every phone", "Laptop, tablet and mobile — layouts checked on all three."],
              [Zap, "Fast, not heavy", "Optimised images and code so it opens quickly even on slow data."],
              [Search, "Found on Google", "Basic SEO and a share preview that looks good on WhatsApp."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Zap;
              return (
                <div key={t as string} className="rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm">
                  <I className="h-8 w-8 text-purple-600" />
                  <h3 className="mt-3 text-lg font-extrabold">{t as string}</h3>
                  <p className="mt-1 text-zinc-600">{d as string}</p>
                </div>
              );
            })}
          </div>

          <h3 className="mb-6 text-2xl font-black">Websites I&apos;ve built</h3>
          <div className="mb-14 grid items-stretch gap-5 md:grid-cols-3">
            {WEB_PROJECTS.map((p) => (
              <article key={p.title} className="flex h-full flex-col rounded-3xl border border-zinc-200 bg-white p-7 shadow-lg shadow-zinc-200/50">
                <p aria-hidden={!p.kind} className="min-h-8 text-[11px] font-bold uppercase leading-4 tracking-[0.12em] text-purple-600">{p.kind || "\u00A0"}</p>
                <h4 className="mt-2 min-h-14 text-xl font-extrabold leading-7">{p.title}</h4>
                <p className="mt-2 flex-1 text-zinc-600">{p.desc}</p>
                <a href={p.href} target="_blank" rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center gap-1 pt-5 font-bold text-purple-700 hover:text-purple-500">
                  {p.cta} <ArrowUpRight className="h-4 w-4" />
                </a>
              </article>
            ))}
          </div>

          <QuoteCTA title="Want a website like this?"
            text="Every project is different, so message me what you need and I'll give you a quote on WhatsApp before we start."
            waMsg="Hi Vishal! I need a website. Can you give me a quote?" />
        </div>
      </section>

      <section id="editing" className="scroll-mt-20 bg-[#0b0b10]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-12 lg:px-10 sm:py-24">
          <SectionHead dark eyebrow="Door 2 · Video Editing" title="Reels and edits people actually watch"
            sub="For creators and brands on Instagram and YouTube. Strong first 2 seconds, clean captions, trending audio — delivered ready to post." />
          <div className="mb-12 grid gap-5 sm:grid-cols-3">
            {[
              [Captions, "Captions that hook", "Word-by-word captions so viewers stay even on mute."],
              [Music2, "Trending audio", "Beat-synced cuts matched to what's trending now."],
              [Sparkles, "Cinematic grade", "Colour and effects that make phone footage look premium."],
            ].map(([Icon, t, d]) => {
              const I = Icon as typeof Zap;
              return (
                <div key={t as string} className="rounded-3xl border border-zinc-800 bg-zinc-900/60 p-6">
                  <I className="h-8 w-8 text-purple-400" />
                  <h3 className="mt-3 text-lg font-extrabold text-white">{t as string}</h3>
                  <p className="mt-1 text-zinc-400">{d as string}</p>
                </div>
              );
            })}
          </div>

          <h3 className="mb-2 text-2xl font-black text-white">My editing work <span className="text-base font-semibold text-zinc-400">— tap play</span></h3>
          <p className="mb-2 text-lg font-semibold text-purple-200">Every video here was shot by me and edited by me.</p>
          <p className="mb-6 text-sm text-zinc-400">Note: These videos are compressed for fast loading, so the quality may look lower here. For better-quality viewing, please visit my Instagram.</p>
          <VideoGallery videos={VIDEOS} />

          <QuoteCTA dark title="Want reels like these?"
            text="Single reel or a monthly pack — message me what you need and I'll give you a quote on WhatsApp before we start."
            waMsg="Hi Vishal! I need video editing. Can you give me a quote?" />
          <div className="mt-8 text-center">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 via-pink-500 to-orange-400 px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-pink-500/40 ring-2 ring-white/20 transition hover:brightness-110">
              For more videos, visit my Instagram
            </a>
            <p className="mt-3 text-sm text-zinc-400">@__vishalprabhu546__</p>
            <a href={waLink("Hi Vishal! I want to book a video shoot & edit. Please share details.")} target="_blank" rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-8 py-4 text-base font-extrabold text-zinc-900 shadow-lg shadow-green-500/30 transition hover:brightness-110">
              Book Your Video Shoot &amp; Edit
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#faf7f2]">
        <div className="mx-auto max-w-7xl px-6 py-16 sm:px-12 lg:px-10 sm:py-24">
          <SectionHead eyebrow="How it works" title="Simple, in 3 steps" sub="No technical talk. You always know what happens next." />
          <div className="grid gap-5 md:grid-cols-3">
            {STEPS.map((s) => (
              <div key={s.n} className="rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-purple-600 text-xl font-black text-white">{s.n}</span>
                <h3 className="mt-4 text-xl font-extrabold">{s.title}</h3>
                <p className="mt-1.5 text-zinc-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-20 border-t border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-16 sm:px-12 lg:px-10 sm:py-24 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="About me" title="Developer by degree, creator by passion"
              sub="I'm Vishal Prabhu — a software developer and video editor working with clients everywhere, fully online. Most people hire two different people for their website and their reels. With me, one person who understands both builds a brand that looks consistent everywhere." />
            <ul className="space-y-3 text-[17px] text-zinc-700">
              <li className="flex gap-3"><GraduationCap className="mt-0.5 h-6 w-6 shrink-0 text-purple-600" /> BE in Electronics &amp; Communication Engineering, Canara Engineering College (2023–2027) · CGPA 8.0/10</li>
              <li className="flex gap-3"><Briefcase className="mt-0.5 h-6 w-6 shrink-0 text-purple-600" /> Freelance web development + video editing for businesses, creators and brands</li>
              <li className="flex gap-3"><MapPin className="mt-0.5 h-6 w-6 shrink-0 text-purple-600" /> Working with clients everywhere, fully online</li>
            </ul>
          </div>
          <div className="flex flex-col items-center rounded-3xl bg-[#0b0b10] p-10 text-center">
            <Image src="/logo.png" alt="VP Digital shield logo" width={180} height={180} className="drop-shadow-[0_0_25px_rgba(168,85,247,0.45)]" />
            <p className="mt-6 text-2xl font-black uppercase tracking-widest text-white">VP Digital</p>
            <p className="mt-2 max-w-sm text-zinc-400">Websites that bring customers. Reels that stop the scroll. One person, both skills.</p>
            <a href={waLink("Hi Vishal! I want to work with you.")}
              target="_blank" rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3.5 font-bold text-zinc-900 transition hover:brightness-110">
              <MessageCircle className="h-5 w-5" /> Start a project
            </a>
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-[#faf7f2]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:px-12 lg:px-10 sm:py-24 lg:grid-cols-2">
          <div>
            <SectionHead eyebrow="Contact" title="Let's build something exceptional"
              sub="Fastest way: WhatsApp. Or send the form and I'll reply within 24 hours." />
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a href={waLink("Hi Vishal! I saw your VP Digital website and I want to discuss a project.")}
                target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 font-bold text-zinc-900 transition hover:brightness-110">
                <MessageCircle className="h-5 w-5" /> WhatsApp me
              </a>
              <a href={EMAIL_LINK} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-900 px-7 py-4 font-bold text-white transition hover:bg-zinc-700">
                <Mail className="h-5 w-5" /> Email me
              </a>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-zinc-300 bg-white px-7 py-4 font-bold text-zinc-900 transition hover:border-purple-400">
                Instagram
              </a>
            </div>
            <div className="mt-8 grid max-w-md grid-cols-2 gap-3">
              <a href="#websites" className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-4 font-bold text-zinc-800 transition hover:border-purple-400">
                <Globe className="h-5 w-5 text-purple-600" /> Need a Website
              </a>
              <a href="#editing" className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white p-4 font-bold text-zinc-800 transition hover:border-purple-400">
                <Clapperboard className="h-5 w-5 text-purple-600" /> Need Video Editing
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="bg-[#0b0b10] pb-24 pt-12 text-zinc-400 md:pb-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 text-center sm:px-12 lg:px-10 md:flex-row md:text-left">
          <div className="flex items-center gap-3">
            <Image src="/logo.png" alt="VP Digital logo" width={44} height={44} />
            <div>
            <p className="text-base font-black uppercase tracking-widest text-white">Vishal Prabhu · VP Digital</p>
            <p className="mt-1 text-sm">Websites + video editing for businesses, creators and brands.</p>
            </div>
          </div>
          <nav className="flex gap-7 text-sm font-semibold">
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-white">Instagram</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-white">LinkedIn</a>
            <a href={EMAIL_LINK} target="_blank" rel="noopener noreferrer" className="hover:text-white">Email</a>
          </nav>
          <p className="text-sm">© 2026 Vishal Prabhu. All rights reserved.</p>
        </div>
      </footer>

      <nav className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-4 border-t border-zinc-200 bg-white/95 text-[12px] font-bold text-zinc-700 backdrop-blur md:hidden"
        aria-label="Quick actions">
        <a href={waLink("Hi Vishal! I saw your VP Digital website.")} target="_blank" rel="noopener noreferrer"
          className="flex flex-col items-center gap-0.5 py-2.5 text-emerald-600">
          <MessageCircle className="h-5 w-5" /> WhatsApp
        </a>
        <a href="#websites" className="flex flex-col items-center gap-0.5 py-2.5">
          <Globe className="h-5 w-5" /> Websites
        </a>
        <a href="#editing" className="flex flex-col items-center gap-0.5 py-2.5">
          <Clapperboard className="h-5 w-5" /> Editing
        </a>
        <a href="#contact" className="flex flex-col items-center gap-0.5 py-2.5">
          <Mail className="h-5 w-5" /> Contact
        </a>
      </nav>

      <Chatbot />
    </main>
  );
}
