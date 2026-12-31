"use client";

import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Bot } from "lucide-react";
import { waLink, INSTAGRAM, EMAIL_LINK } from "@/lib/site";

/**
 * Prabhu Pixels assistant — guided chat for the preview.
 * To plug in a real AI later, replace `respond()` with an API call that
 * returns the same { text, quickReplies } shape; UI/state stay unchanged.
 */

type Msg = { from: "bot" | "user"; text: string };
type Step = "start" | "service" | "name" | "details" | "done";
type Lead = { service?: string; name?: string; details?: string };

const QUOTE =
  "Every project is different, so Vishal gives quotes personally on WhatsApp. Tell me what you need here, or tap below to ask him directly — he'll reply with a quote before starting.";

const PROCESS =
  "Simple 3 steps: 1) Message Vishal what you need. 2) He builds it and sends you a preview to check on your phone. 3) You approve, it goes live / reels are ready to post.";

const DELIVERY =
  "Reels are usually delivered in 24–48 hours. A starter website takes about 5 days, a business website about 10 days.";

const CONTACT =
  "Of course — you can talk to Vishal personally on WhatsApp. Tap the button below and it opens his WhatsApp directly. I don't display his number here.";

const SERVICES =
  "Vishal offers two services: 1) Websites — fast, phone-friendly sites for businesses, shops, salons and creators, with WhatsApp buttons. 2) Video editing — reels and brand videos, shot and edited by him. Which one do you need?";

const LOCATION =
  "Vishal works fully online with clients everywhere, so your location doesn't matter — everything happens over WhatsApp and calls.";

const PORTFOLIO =
  "You can see his work right on this page — scroll to \"Websites I've built\" for live sites and the video editing section for his films and reels. For more videos, visit his Instagram (linked in the editing section).";

const NAME_RE = /^[A-Za-z][A-Za-z.'-]*( [A-Za-z][A-Za-z.'-]*){0,2}$/;

function respond(
  input: string,
  step: Step,
  lead: Lead
): { text: string; quickReplies: string[]; nextStep: Step; lead: Lead } {
  const t = input.toLowerCase().trim();
  const next = { ...lead };
  const stay: Step = step === "start" ? "service" : step;
  const isQuestion =
    t.includes("?") ||
    /^(how|what|when|where|why|who|can|could|do|does|is|are|will|would)\b/.test(t);

  // --- Intents first, before any name/details capture, at every step. ---
  // Contact / number / talk personally — never display digits.
  if (
    /(number|phone|whatsapp|call him|talk to (him|vishal)|speak to|contact|personally|directly|reach him|get in touch)/.test(t)
  ) {
    return { text: CONTACT, quickReplies: ["Just WhatsApp him", "I need a Website", "I need Video Editing"], nextStep: stay, lead: next };
  }
  if (/(price|pricing|cost|charge|rate|package|quote|how much|budget|fee)/.test(t)) {
    return { text: QUOTE, quickReplies: ["Just WhatsApp him", "I need a Website", "I need Video Editing"], nextStep: stay, lead: next };
  }
  if (/(how long|timeline|deliver|days|fast|when|deadline|turnaround|duration)/.test(t)) {
    return { text: DELIVERY, quickReplies: ["I need a Website", "I need Video Editing", "Get a quote"], nextStep: stay, lead: next };
  }
  if (/(where|location|based|city|address|near|local)/.test(t)) {
    return { text: LOCATION, quickReplies: ["I need a Website", "I need Video Editing", "Just WhatsApp him"], nextStep: stay, lead: next };
  }
  if (/(portfolio|samples?|examples?|previous work|your work|show me|past work)/.test(t)) {
    return { text: PORTFOLIO, quickReplies: ["I need a Website", "I need Video Editing", "Just WhatsApp him"], nextStep: stay, lead: next };
  }
  if (/(how (does|do)|process|steps|how it works)/.test(t)) {
    return { text: PROCESS, quickReplies: ["I need a Website", "I need Video Editing", "Get a quote"], nextStep: stay, lead: next };
  }
  if (/(what (do|services|offer)|services|offer|do you do)/.test(t)) {
    return { text: SERVICES, quickReplies: ["I need a Website", "I need Video Editing", "Get a quote"], nextStep: stay, lead: next };
  }
  if (/^(hi|hello|hey|namaste|good (morning|afternoon|evening))\b/.test(t) && t.split(/\s+/).length <= 4) {
    return {
      text: "Hello! I'm the Prabhu Pixels assistant. Are you looking for a website, or video editing?",
      quickReplies: ["I need a Website", "I need Video Editing", "Get a quote"],
      nextStep: stay,
      lead: next,
    };
  }

  // Service selection (only when not already collecting details).
  if (step !== "details" && /(website|web ?site|web development|landing page)/.test(t)) {
    next.service = "Website";
    if (next.name) {
      return { text: `Great, ${next.name}! Tell me a little about your website — for example "website for my salon".`, quickReplies: [], nextStep: "details", lead: next };
    }
    return {
      text: "Great choice! Vishal builds fast, phone-friendly websites with WhatsApp buttons on every page. May I know your name?",
      quickReplies: [],
      nextStep: "name",
      lead: next,
    };
  }
  if (step !== "details" && /(reel|video edit|editing|edit my|instagram|youtube|shorts)/.test(t)) {
    next.service = "Video Editing";
    if (next.name) {
      return { text: `Nice, ${next.name}! Tell me a little about your videos — for example "10 reels a month for my shop".`, quickReplies: [], nextStep: "details", lead: next };
    }
    return {
      text: "Nice! Vishal edits reels with captions, trending audio and beat-sync cuts — single reels or monthly packs. May I know your name?",
      quickReplies: [],
      nextStep: "name",
      lead: next,
    };
  }

  // --- Collection steps, only for non-question replies. ---
  if (step === "name") {
    if (t === "skip") {
      return { text: "No problem! Tell me a little about your project — for example \"website for my salon\" or \"10 reels a month for my shop\".", quickReplies: [], nextStep: "details", lead: next };
    }
    // Name = short 1–3 word, non-question reply only.
    if (!isQuestion && NAME_RE.test(input.trim())) {
      next.name = input.trim();
      return {
        text: `Nice to meet you, ${next.name}! Tell me a little about your project — for example "website for my salon" or "10 reels a month for my shop".`,
        quickReplies: [],
        nextStep: "details",
        lead: next,
      };
    }
    return {
      text: "Sorry, I didn't catch that as a name. What's your name? (Just your name is fine — or tap Skip.)",
      quickReplies: ["Skip"],
      nextStep: "name",
      lead: next,
    };
  }
  if (step === "details" && !isQuestion) {
    next.details = input.trim();
    return {
      text: `Perfect, ${next.name ?? "friend"}! I've noted everything. Tap the green button below and this summary goes straight to Vishal on WhatsApp — he'll reply personally with a quote.`,
      quickReplies: ["Send to Vishal on WhatsApp", "Start again"],
      nextStep: "done",
      lead: next,
    };
  }

  return {
    text: "I can help with websites, video editing, quotes and delivery times — or tap below to talk to Vishal directly. What are you looking for?",
    quickReplies: ["I need a Website", "I need Video Editing", "Get a quote", "Just WhatsApp him"],
    nextStep: stay,
    lead: next,
  };
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [quick, setQuick] = useState<string[]>([]);
  const [step, setStep] = useState<Step>("start");
  const [lead, setLead] = useState<Lead>({});
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing, open]);

  const botSay = (text: string, quickReplies: string[]) => {
    setTyping(true);
    setQuick([]);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text }]);
      setQuick(quickReplies);
    }, 650);
  };

  const startChat = () => {
    setOpen(true);
    if (msgs.length === 0) {
      botSay(
        "Hi! 👋 I'm the Prabhu Pixels assistant. Before you talk to Vishal, I can answer questions and note down what you need.\n\nAre you looking for a website, or video editing?",
        ["I need a Website", "I need Video Editing", "Get a quote", "How it works"]
      );
      setStep("service");
    }
  };

  const summaryLink = () =>
    waLink(
      `Hi Vishal! I'm ${lead.name ?? ""}. I need: ${lead.service ?? "a project"}.\nProject details: ${lead.details ?? ""}\n(Sent via the Prabhu Pixels website assistant)`
    );

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text) return;
    setInput("");
    setMsgs((m) => [...m, { from: "user", text }]);

    if (text === "Send to Vishal on WhatsApp" || text === "Just WhatsApp him") {
      window.open(text === "Just WhatsApp him" ? waLink("Hi Vishal! I saw your Prabhu Pixels website.") : summaryLink(), "_blank");
      botSay("Opening WhatsApp… Vishal will take it from there. Anything else I can help with?", ["Get a quote", "Start again"]);
      return;
    }
    if (text === "Start again") {
      setLead({});
      setStep("service");
      botSay("No problem! Website or video editing — what do you need?", ["I need a Website", "I need Video Editing", "Get a quote"]);
      return;
    }
    const r = respond(text, step, lead);
    setStep(r.nextStep);
    setLead(r.lead);
    botSay(r.text, r.quickReplies);
  };

  return (
    <>
      {!open && (
        <button onClick={startChat} aria-label="Chat with Prabhu Pixels assistant"
          className="fixed bottom-5 right-4 z-[60] flex h-[3.25rem] w-[3.25rem] items-center justify-center gap-2 rounded-full bg-purple-600 font-bold text-white shadow-2xl shadow-purple-600/40 transition hover:bg-purple-500 md:bottom-6 md:right-6 md:h-auto md:w-auto md:py-3.5 md:pl-4 md:pr-5">
          <span className="relative hidden h-3 w-3 md:flex">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
            <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-400" />
          </span>
          <MessageCircle className="h-6 w-6 md:h-5 md:w-5" /> <span className="hidden md:inline">Chat with us</span>
        </button>
      )}

      {open && (
        <div className="fixed inset-x-3 bottom-3 z-[60] flex max-h-[72vh] flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl sm:inset-x-auto sm:right-6 sm:w-[380px] md:bottom-6"
          role="dialog" aria-label="Chat with Prabhu Pixels assistant">
          <div className="flex items-center gap-3 bg-[#0b0b10] px-5 py-4 text-white">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-600">
              <Bot className="h-6 w-6" />
            </span>
            <div className="flex-1">
              <p className="font-extrabold leading-tight">Prabhu Pixels Assistant</p>
              <p className="text-xs text-zinc-300">Automated assistant · replies instantly</p>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat"
              className="rounded-full p-2 transition hover:bg-white/10">
              <X className="h-5 w-5" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto bg-[#faf7f2] px-4 py-4">
            {msgs.map((m, i) => (
              <div key={i} className={m.from === "user" ? "flex justify-end" : "flex justify-start"}>
                <p className={`max-w-[85%] whitespace-pre-line rounded-2xl px-4 py-3 text-[15px] leading-relaxed ${
                  m.from === "user"
                    ? "rounded-br-md bg-purple-600 text-white"
                    : "rounded-bl-md border border-zinc-200 bg-white text-zinc-800"
                }`}>{m.text}</p>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <p className="rounded-2xl rounded-bl-md border border-zinc-200 bg-white px-4 py-3 text-zinc-400">Typing…</p>
              </div>
            )}
            {step === "done" && !typing && (
              <div className="space-y-2 pt-1">
                <a href={summaryLink()} target="_blank" rel="noopener noreferrer"
                  className="block rounded-xl bg-[#25D366] px-4 py-3.5 text-center font-bold text-zinc-900">
                  Send summary to Vishal on WhatsApp
                </a>
                <div className="flex gap-2">
                  <a href={EMAIL_LINK} target="_blank" rel="noopener noreferrer"
                    className="flex-1 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-center text-sm font-bold text-zinc-800">Email instead</a>
                  <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer"
                    className="flex-1 rounded-xl border border-zinc-300 bg-white px-4 py-2.5 text-center text-sm font-bold text-zinc-800">Instagram DM</a>
                </div>
              </div>
            )}
          </div>

          {quick.length > 0 && (
            <div className="flex flex-wrap gap-2 border-t border-zinc-100 bg-white px-4 py-3">
              {quick.map((q) => (
                <button key={q} onClick={() => send(q)}
                  className="rounded-full border border-purple-300 bg-purple-50 px-3.5 py-2 text-sm font-semibold text-purple-700 transition hover:bg-purple-100">
                  {q}
                </button>
              ))}
            </div>
          )}

          <form onSubmit={(e) => { e.preventDefault(); send(input); }}
            className="flex items-center gap-2 border-t border-zinc-200 bg-white px-3 py-3">
            <input value={input} onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message…" aria-label="Type your message"
              className="flex-1 rounded-full border border-zinc-300 px-4 py-2.5 text-[15px] text-zinc-900 outline-none focus:border-purple-500" />
            <button type="submit" aria-label="Send message"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-purple-600 text-white transition hover:bg-purple-500">
              <Send className="h-5 w-5" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
