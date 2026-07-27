"use client"

import { motion } from "framer-motion"
import { ArrowRight, Sparkles } from "lucide-react"

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center px-6 pb-20 pt-32 lg:px-8"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="mx-auto w-full max-w-5xl text-center"
      >
        <motion.div variants={item} className="mb-8 flex justify-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 text-xs font-medium text-muted backdrop-blur">
            <Sparkles className="h-3.5 w-3.5 text-tech" />
            Engineering precision · Creative artistry
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
        >
          We design and build secure, scalable, and high-performance digital infrastructures that serve as the backbone of modern businesses. From cloud architecture and backend systems to APIs, databases, and enterprise solutions, our engineering ensures maximum reliability, security, and performance.
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-8 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-lg"
        >
          Bridging the gap between robust system architecture and cinematic digital
          experiences. From optimizing network backbones to deploying full-stack products,
          graphic identity, and high-production video.
        </motion.p>

        <motion.div
          variants={item}
          className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <a
            href="#work"
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-all duration-300 ease-in-out hover:bg-tech hover:text-background sm:w-auto"
          >
            Explore Work
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <a
            href="#connect"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-surface/50 px-6 py-3 text-sm font-semibold text-foreground backdrop-blur transition-all duration-300 ease-in-out hover:border-foreground sm:w-auto"
          >
            Start a Project
          </a>
        </motion.div>

        <motion.div
          variants={item}
          className="mx-auto mt-16 grid max-w-2xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4"
        >
          {[
            { k: "8+", v: "Years" },
            { k: "40+", v: "Projects" },
            { k: "4", v: "Disciplines" },
            { k: "4K", v: "Production" },
          ].map((s) => (
            <div key={s.v} className="bg-surface/60 px-4 py-5 backdrop-blur">
              <div className="text-2xl font-semibold text-foreground">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted">{s.v}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
