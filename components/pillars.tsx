"use client"

import { motion } from "framer-motion"
import { Code, Palette, Server, Video } from "lucide-react"
import { Reveal } from "./reveal"

const pillars = [
  {
    icon: Code,
    title: "Full-Stack Dev",
    desc: "End-to-end product engineering — from database schema and APIs to polished, performant React interfaces.",
    tone: "tech" as const,
  },
  {
    icon: Palette,
    title: "Graphic Design",
    desc: "Brand identity, editorial layouts, and interface systems crafted with typographic discipline.",
    tone: "creative" as const,
  },
  {
    icon: Server,
    title: "Network Engineering",
    desc: "Resilient infrastructure — routing, monitoring, and backbone optimization for scale and uptime.",
    tone: "tech" as const,
  },
  {
    icon: Video,
    title: "Videography",
    desc: "Cinematic capture and post — from concept and color grading to 4K promotional storytelling.",
    tone: "creative" as const,
  },
]

export function Pillars() {
  return (
    <section id="pillars" className="relative px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-tech">
            01 — Core Disciplines
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            The Four Pillars
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted">
            A rare hybrid practice where technical rigor and visual craft reinforce one
            another across every engagement.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((p, i) => {
            const Icon = p.icon
            const accent = p.tone === "tech" ? "text-tech" : "text-creative"
            const hoverBorder =
              p.tone === "tech"
                ? "hover:border-tech/60"
                : "hover:border-creative/60"
            return (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative border border-transparent bg-surface/70 p-8 backdrop-blur transition-all duration-300 ease-in-out hover:bg-surface-2 ${hoverBorder}`}
              >
                <div
                  className={`mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background transition-all duration-300 group-hover:-translate-y-1 ${accent}`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.desc}</p>
                <span
                  className={`mt-6 block h-px w-0 transition-all duration-300 group-hover:w-full ${
                    p.tone === "tech" ? "bg-tech" : "bg-creative"
                  }`}
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
