import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import "./globals.css"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Digital Architect — Engineering & Creative Studio",
  description:
    "Multi-disciplinary technologist and creative: full-stack web development, graphic design, network engineering, and videography. Bridging robust system architecture with cinematic digital experiences.",
  keywords: [
    "Full-Stack Developer",
    "Graphic Design",
    "Network Engineering",
    "Videography",
    "Portfolio",
  ],
  authors: [{ name: "Digital Architect" }],
  openGraph: {
    title: "Digital Architect — Engineering & Creative Studio",
    description:
      "Bridging robust system architecture with cinematic digital experiences.",
    type: "website",
  },
}

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  colorScheme: "dark",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
