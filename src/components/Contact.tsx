"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email && formState.message) {
      setIsSubmitting(true);
      try {
        const response = await fetch("https://formsubmit.co/ajax/vishalprabhu58@gmail.com", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formState.name,
            email: formState.email,
            message: formState.message,
            _subject: `New Portfolio Inquiry from ${formState.name}`,
          }),
        });

        if (response.ok) {
          setIsSubmitted(true);
          setFormState({ name: "", email: "", message: "" });
        } else {
          console.error("Form submission failed");
        }
      } catch (err) {
        console.error("Form submission error:", err);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  return (
    <section id="contact" className="relative z-20 py-16 sm:py-24 px-4 sm:px-12 md:px-24 lg:px-32 scroll-mt-24">
      {/* Background Decorative Mesh Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#1c1917_1.2px,transparent_1.2px)] [background-size:24px_24px] opacity-15 pointer-events-none" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Side: Call to Action */}
          <div className="lg:col-span-6 flex flex-col gap-6 lg:sticky lg:top-24">
            <span className="text-xs tracking-[0.25em] text-purple-400 font-sans font-bold uppercase">
              Get In Touch
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-white tracking-tighter uppercase leading-[0.95] font-sans">
              LET&apos;S BUILD <br />
              SOMETHING <br />
              EXCEPTIONAL.
            </h2>
            <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-md mt-2 font-sans">
              Available for freelance projects, collaborations, and creative opportunities. Let&apos;s combine code and creation to make your brand stand out.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mt-6">
              <a
                href="https://mail.google.com/mail/?view=cm&fs=1&to=vishalprabhu58@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-white text-black font-sans text-xs tracking-wider uppercase hover:bg-purple-400 hover:text-white transition-all duration-300 flex items-center gap-2 font-bold shadow-lg shadow-white/5 hover:shadow-purple-500/10 cursor-pointer min-w-[140px] justify-center"
              >
                <Mail className="w-4 h-4" />
                EMAIL ME
              </a>
              <a
                href="https://www.instagram.com/__vishalprabhu546__/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-transparent border border-zinc-800 text-zinc-400 font-sans text-xs tracking-wider uppercase hover:text-white hover:border-zinc-500 transition-all duration-300 flex items-center gap-2 font-bold cursor-pointer justify-center"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                INSTAGRAM
              </a>
            </div>
          </div>

          {/* Right Side: Inquiry Form */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="glass-panel rounded-2xl border border-zinc-800/60 p-6 sm:p-10 relative overflow-hidden"
            >
              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <CheckCircle2 className="w-16 h-16 text-purple-400 mb-4 animate-bounce" />
                  <h3 className="text-xl font-bold text-white mb-2 uppercase font-sans">MESSAGE SENT SUCCESSFULLY</h3>
                  <p className="text-xs text-zinc-500 max-w-xs leading-relaxed font-sans">
                    Thank you for reaching out! I will review your message and get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-sans font-bold text-purple-400 tracking-wider uppercase">
                      01. YOUR NAME
                    </span>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full bg-[#121212]/50 border border-zinc-800 rounded-lg py-3 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-sans font-bold text-purple-400 tracking-wider uppercase">
                      02. EMAIL ADDRESS
                    </span>
                    <input
                      type="email"
                      required
                      placeholder="e.g. john@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full bg-[#121212]/50 border border-zinc-800 rounded-lg py-3 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all font-sans"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <span className="text-[10px] font-sans font-bold text-purple-400 tracking-wider uppercase">
                      03. PROJECT DETAILS
                    </span>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe the scope, objectives, or any ideas you want to explore..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full bg-[#121212]/50 border border-zinc-800 rounded-lg py-3 px-4 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/30 transition-all font-sans resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-lg bg-purple-500/10 border border-purple-500/30 hover:bg-purple-500/25 hover:border-purple-500 transition-all duration-300 text-xs font-sans font-bold tracking-widest text-white uppercase mt-4 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "SENDING..." : "SEND INQUIRY"}
                    <ArrowRight className="w-4 h-4 text-purple-400" />
                  </button>
                </form>
              )}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
