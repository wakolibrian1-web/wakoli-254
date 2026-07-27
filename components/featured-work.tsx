"use client"

import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { Reveal } from "./reveal"

type Tag = "Network" | "Dev" | "Design" | "Video"

const tagStyles: Record<Tag, string> = {
  Network: "border-tech/40 text-tech",
  Dev: "border-tech-strong/40 text-tech-strong",
  Design: "border-creative/40 text-creative",
  Video: "border-creative/40 text-creative",
}

const projects: {
  title: string
  summary: string
  highlights: string
  image: string
  tags: Tag[]
}[] = [
  {
    title: "NextGen Media CDN",
    summary: "Full-scale video streaming architecture.",
    highlights:
      "Full-stack deployment, custom network routing optimization, and automated video transcoding scripts.",
    image: "/projects/nextgen-cdn.png",
    tags: ["Network", "Dev", "Video"],
  },
  {
    title: "CyberOps Command Center",
    summary: "A secure network monitoring dashboard UI.",
    highlights:
      "Advanced graphic dashboard UI/UX design, custom data visualizations, and frontend React architecture.",
    image: "/projects/cyberops.png",
    tags: ["Design", "Dev", "Network"],
  },
  {
    title: "Brand Launch: CineVibe Studios",
    summary: "Complete visual rebrand package.",
    highlights:
      "Full corporate graphic identity, brand style guide design, and a cinematic 4K video promotional campaign reel.",
    image: "/projects/cinevibe.png",
    tags: ["Design", "Video"],
  },
  {
    title: "SecureStream Web Platform",
    summary: "Secure video-on-demand web app.",
    highlights:
      "Robust backend user authentication, encrypted video playback infrastructure, and custom video player UI design.",
    image: "/projects/securestream.png",
    tags: ["Dev", "Video", "Design"],
  },
]

export function FeaturedWork() {
  return (
    <section id="work" className="relative px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-2xl">
          <span className="font-mono text-xs uppercase tracking-widest text-creative">
            02 — Selected Projects
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Featured Work
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted">
            Hybrid engagements where infrastructure, code, design, and film converge into a
            single cohesive product.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-surface/70 backdrop-blur transition-all duration-300 ease-in-out hover:border-foreground/30"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={p.image || "/placeholder.svg"}
                  alt={`${p.title} — ${p.summary}`}
                  className="h-full w-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/70 text-foreground opacity-0 backdrop-blur transition-all duration-300 group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>

              <div className="p-6 lg:p-8">
                <div className="mb-4 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider ${tagStyles[t]}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-semibold text-foreground">{p.title}</h3>
                <p className="mt-1 text-sm font-medium text-muted">{p.summary}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.highlights}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
