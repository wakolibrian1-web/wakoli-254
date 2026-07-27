export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative mt-24 border-t border-border px-6 py-10 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md border border-border bg-surface font-mono text-xs text-tech">
            DA
          </span>
          <span className="text-sm font-medium text-foreground">Digital Architect</span>
        </div>
        <p className="text-xs text-muted">
          © {year} Digital Architect. Engineered &amp; designed end-to-end.
        </p>
      </div>
    </footer>
  )
}
