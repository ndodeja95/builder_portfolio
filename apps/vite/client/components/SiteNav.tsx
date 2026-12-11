import { useEffect, useState } from "react"

export function SiteNav() {
  const [here, setHere] = useState(1)

  useEffect(() => {
    const id = window.setInterval(() => {
      setHere((n) => Math.max(1, Math.min(4, n + (Math.random() > 0.5 ? 1 : -1))))
    }, 9000)
    return () => window.clearInterval(id)
  }, [])

  return (
    <header className="sticky top-0 z-40 grid grid-cols-8 items-start gap-x-ds-md bg-background/85 px-ds-lg py-ds-md backdrop-blur-md" data-oid="a247a7fc5b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <a href="#top" className="col-span-2 text-label font-medium text-foreground hover:text-muted-foreground" data-oid="b95b8adabb">© Nitesh Dodeja</a>
      <nav className="col-span-3 col-start-4 flex gap-ds-lg" data-oid="199d2cc10d">
        <a href="#work" className="text-label font-medium text-foreground transition-colors hover:text-muted-foreground" data-oid="29431987c4">Work</a>
        <a href="#patents" className="text-label font-medium text-foreground transition-colors hover:text-muted-foreground" data-oid="fdc7452852">Patents</a>
        <a href="#contact" className="text-label font-medium text-foreground transition-colors hover:text-muted-foreground" data-oid="0625d07191">Contact</a>
      </nav>
      <div className="col-span-2 col-start-7 flex items-center justify-end gap-ds-sm" data-oid="e6542abdec">
        <span className="relative flex h-2 w-2" aria-hidden="true" data-oid="bc67fbaa2c">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" data-oid="6c93067f37" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" data-oid="19f6e4e694" />
        </span>
        <span className="font-mono text-mono text-muted-foreground" data-oid="20fe7484ad" data-oid-text-editable="false" data-oid-text-source="expression:0154c0dabe71|text">{here} here</span>
      </div>
    </header>
  )
}
