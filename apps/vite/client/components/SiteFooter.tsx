import { ArrowUpRight } from "lucide-react"

export function SiteFooter() {
  return (
    <footer id="contact" className="relative mt-ds-3xl grid grid-cols-8 gap-x-ds-md overflow-hidden bg-foreground px-ds-lg pb-ds-lg pt-ds-2xl text-background" data-oid="e146c7a520" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -right-[10vw] -top-[10vw] h-[36vw] w-[36vw] rounded-full bg-accent opacity-90 blur-[2px]" aria-hidden="true" data-oid="6342a7528a" />

      <p className="relative col-span-1 font-mono text-mono text-background/60" data-oid="6a8c0f1e9d">(04) Contact</p>
      <h2 className="relative col-span-8 mt-ds-lg text-[length:min(12vw,22vh)] font-medium leading-[0.86] tracking-[-0.06em] text-background" data-oid="5ea693f27f">
        <span className="-ml-[0.04em] block" data-oid="ff997c8864">Let's build</span>
        <span className="block pl-[25%]" data-oid="08b2b53021">something</span>
        <span className="block pl-[12.5%]" data-oid="b8e3e0a06d">agentic.</span>
      </h2>

      <div className="relative col-span-5 col-start-4 mt-ds-xl flex flex-wrap gap-ds-sm" data-oid="0f4a6e842c">
        <a href="mailto:nitesh.dodeja95@gmail.com" className="inline-flex items-center gap-ds-sm rounded-full border border-background px-ds-lg py-ds-md text-heading font-medium tracking-[-0.015em] text-background transition-colors duration-300 hover:bg-background hover:text-foreground" data-oid="031b3fc76f">nitesh.dodeja95@gmail.com<ArrowUpRight className="h-6 w-6" data-oid="5b1887a0b3" /></a>
        <a href="https://www.linkedin.com/in/nitesh-dodeja-7a5823b9/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-ds-sm rounded-full border border-background px-ds-lg py-ds-md text-heading font-medium tracking-[-0.015em] text-background transition-colors duration-300 hover:bg-background hover:text-foreground" data-oid="9683d3cf2b">LinkedIn<ArrowUpRight className="h-6 w-6" data-oid="a74c3a4a8f" /></a>
      </div>

      <div className="relative col-span-8 mt-ds-2xl flex justify-between border-t border-background/30 pt-ds-md" data-oid="2047a38f66">
        <p className="text-label font-medium text-background/60" data-oid="d5018ebb23">© 2026 Nitesh Dodeja</p>
        <p className="text-label font-medium text-background/60" data-oid="a67bede5be">Built by hand, with agents</p>
        <a href="#top" className="text-label font-medium text-background hover:text-accent" data-oid="77f8a78e07">Back to top ↑</a>
      </div>
    </footer>
  )
}
