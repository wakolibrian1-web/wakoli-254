"use client"

import { MessageCircle } from "lucide-react"

export function WhatsAppWidget() {
  return (
    <a
      href="https://wa.me"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with me on WhatsApp"
      className="group fixed bottom-6 right-6 z-50 flex items-center"
    >
      <span className="pointer-events-none absolute right-16 whitespace-nowrap rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-foreground opacity-0 shadow-lg backdrop-blur transition-all duration-300 ease-in-out group-hover:-translate-x-1 group-hover:opacity-100">
        Chat with me
      </span>
      <span className="wa-pulse flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform duration-300 ease-in-out group-hover:scale-105">
        <MessageCircle className="h-7 w-7" fill="currentColor" strokeWidth={0} />
      </span>
    </a>
  )
}
