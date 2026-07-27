"use client"

import { motion } from "framer-motion"
import { Github, Linkedin, Youtube, Mail, Send } from "lucide-react"
import { Reveal } from "./reveal"

const socials = [
  { label: "GitHub", href: "https://github.com", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com", icon: Linkedin },
  { label: "Vimeo / YouTube", href: "https://youtube.com", icon: Youtube },
  { label: "Email", href: "mailto:wakolibrian1@gmail.com", icon: Mail },
]

export function Connect() {
  return (
    <section id="connect" className="relative px-6 pt-24 lg:px-8 lg:pt-32">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <span className="font-mono text-xs uppercase tracking-widest text-creative">
              04 — Let&apos;s build
            </span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Start a conversation
            </h2>
            <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted">
              Whether you need resilient infrastructure, a full-stack platform, a brand
              identity, or a cinematic reel — I&apos;d love to hear about the project.
            </p>

            <div className="mt-10 flex flex-col gap-3">
              {socials.map((s) => {
                const Icon = s.icon
                const external = s.href.startsWith("http")
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="group flex items-center gap-4 rounded-xl border border-border bg-surface/60 px-4 py-3 backdrop-blur transition-all duration-300 ease-in-out hover:border-foreground/40 hover:bg-surface-2"
                  >
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-background text-muted transition-colors duration-300 group-hover:text-foreground">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-medium text-foreground">{s.label}</span>
                  </a>
                )
              })}
            </div>
          </Reveal>

          <motion.form
            action="https://formspree.io"
            method="POST"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="rounded-2xl border border-border bg-surface/70 p-6 backdrop-blur sm:p-8"
          >
            <div className="flex flex-col gap-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Jane Doe"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted/60 focus:border-tech"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Email Address
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="jane@company.com"
                  className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted/60 focus:border-tech"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-xs font-medium uppercase tracking-wider text-muted"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me about your project…"
                  className="w-full resize-none rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors duration-300 placeholder:text-muted/60 focus:border-tech"
                />
              </div>

              <button
                type="submit"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all duration-300 ease-in-out hover:bg-tech"
              >
                Send Message
                <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </button>

              <p className="text-center text-xs text-muted">
                Form endpoint configured for wakolibrian1@gmail.com via Formspree.
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
