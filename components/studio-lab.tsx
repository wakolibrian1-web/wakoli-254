"use client"

import { motion } from "framer-motion"
import { Server, Terminal, Camera, Aperture } from "lucide-react"

const lab = {
  title: "The Infrastructure Lab",
  subtitle: "Developer & networking stack",
  icon: Terminal,
  groups: [
    {
      label: "Development",
      items: ["TypeScript / React", "Node.js / Next.js", "PostgreSQL / Redis", "Docker / CI-CD"],
    },
    {
      label: "Networking",
      items: ["Cisco IOS / Routing", "BGP / OSPF", "Firewalls / VLANs", "Prometheus / Grafana"],
    },
  ],
}

const studio = {
  title: "The Creative Studio",
  subtitle: "Design suites, cameras & editing",
  icon: Aperture,
  groups: [
    {
      label: "Design",
      items: ["Adobe Photoshop", "Illustrator / InDesign", "Figma", "Brand Systems"],
    },
    {
      label: "Film & Video",
      items: ["Sony FX / Mirrorless", "DaVinci Resolve", "Premiere Pro", "After Effects"],
    },
  ],
}

function Panel({
  data,
  tone,
  delay,
}: {
  data: typeof lab
  tone: "tech" | "creative"
  delay: number
}) {
  const Icon = data.icon
  const accent = tone === "tech" ? "text-tech" : "text-creative"
  const chip =
    tone === "tech"
      ? "border-tech/30 hover:border-tech/70 hover:text-tech"
      : "border-creative/30 hover:border-creative/70 hover:text-creative"
  const SubIcon = tone === "tech" ? Server : Camera

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex flex-col rounded-2xl border border-border bg-surface/70 p-8 backdrop-blur lg:p-10"
    >
      <div className="mb-8 flex items-center gap-4">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-background ${accent}`}>
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-xl font-semibold text-foreground">{data.title}</h3>
          <p className="text-sm text-muted">{data.subtitle}</p>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {data.groups.map((g) => (
          <div key={g.label}>
            <div className="mb-4 flex items-center gap-2">
              <SubIcon className={`h-4 w-4 ${accent}`} />
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {g.label}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {g.items.map((it) => (
                <span
                  key={it}
                  className={`rounded-lg border bg-background px-3 py-2 text-sm text-foreground transition-all duration-300 ease-in-out ${chip}`}
                >
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export function StudioLab() {
  return (
    <section id="studio-lab" className="relative px-6 py-24 lg:px-8 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-2xl"
        >
          <span className="font-mono text-xs uppercase tracking-widest text-tech">
            03 — Tooling
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Technical Lab <span className="text-muted">vs.</span> Creative Studio
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-muted">
            Two environments, one operator — the systems that power the engineering and the
            instruments that shape the craft.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Panel data={lab} tone="tech" delay={0} />
          <Panel data={studio} tone="creative" delay={0.1} />
        </div>
      </div>
    </section>
  )
}
