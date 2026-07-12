"use client";

import { useState, type FormEvent } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { profile, socials } from "@/lib/data";
import { socialIcons } from "@/lib/icons";
import { SectionHeading } from "../ui/SectionHeading";
import { Button } from "../ui/Button";
import { Reveal } from "../ui/Reveal";

const inputClass =
  "w-full rounded-lg border border-border bg-card/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-ring/30";

export function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio contact from ${form.name || "someone"}`,
    );
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something"
          subtitle="Have a role, a project, or just want to say hi? My inbox is open."
        />

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {/* Info */}
          <Reveal className="flex flex-col gap-6">
            <p className="text-muted">
              I&apos;m currently{" "}
              <span className="text-foreground">open to work</span> and happy to
              chat about full-stack, AI/ML, or freelance projects.
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="group inline-flex items-center gap-3 text-lg font-medium transition-colors hover:text-accent"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card/50 text-accent">
                <Mail className="h-5 w-5" />
              </span>
              {profile.email}
            </a>

            <div className="inline-flex items-center gap-2 text-muted">
              <MapPin className="h-4 w-4 text-accent" /> {profile.location}
            </div>

            <div className="flex gap-3 pt-2">
              {socials.map((s) => {
                const Icon = socialIcons[s.name];
                return (
                  <a
                    key={s.name}
                    href={s.href}
                    target={s.name === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent/50 hover:text-accent"
                  >
                    {Icon && <Icon className="h-4 w-4" />}
                  </a>
                );
              })}
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="glass flex flex-col gap-4 rounded-2xl p-6">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your name"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className={inputClass}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-sm font-medium">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell me about it…"
                  className={`${inputClass} resize-none`}
                />
              </div>

              <Button type="submit" className="mt-1 w-full">
                <Send className="h-4 w-4" /> Send message
              </Button>

              {sent && (
                <p className="text-center text-sm text-muted" role="status">
                  Opening your email app… if nothing happens, email me at{" "}
                  <a
                    href={`mailto:${profile.email}`}
                    className="text-accent underline"
                  >
                    {profile.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
