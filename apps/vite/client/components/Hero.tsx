import { useEffect, useState } from "react"
import { repoImg } from "../lib/repoAssets"

const rise = `
@keyframes nd-rise { from { opacity: 0; transform: translateY(0.35em); filter: blur(12px); } to { opacity: 1; transform: none; filter: none; } }
.nd-rise { animation: nd-rise 1.1s cubic-bezier(0.16, 1, 0.3, 1) both; }
@media (prefers-reduced-motion: reduce) { .nd-rise { animation: none; } }
`

function useIstClock() {
  const fmt = () =>
    new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date())
  const [time, setTime] = useState(fmt)
  useEffect(() => {
    const id = window.setInterval(() => setTime(fmt()), 1000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

export function Hero() {
  const time = useIstClock()

  return (
    <section id="top" className="relative grid min-h-[calc(100svh-56px)] grid-cols-8 grid-rows-[auto_1fr_auto_auto] gap-x-ds-md gap-y-ds-lg overflow-hidden px-ds-lg pb-ds-lg pt-ds-xl" data-oid="e216f69b2d" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <style data-oid="ab851b512f">{rise}</style>

      <div className="nd-rise col-span-2 row-start-1" style={{ animationDelay: "0.1s" }} data-oid="b9a42f7093">
        <p className="text-label font-medium text-foreground" data-oid="7e0806667c">Agentic AI Architect</p>
        <p className="text-label font-medium text-muted-foreground" data-oid="124684c0e1">Adobe</p>
      </div>
      <div className="nd-rise col-span-2 col-start-4 row-start-1" style={{ animationDelay: "0.18s" }} data-oid="4463f88727">
        <p className="font-mono text-mono text-muted-foreground" data-oid="50fbe64c09">Portfolio — Index 2026</p>
      </div>
      <div className="nd-rise col-span-2 col-start-7 row-start-1 text-right" style={{ animationDelay: "0.26s" }} data-oid="d6fb92c659">
        <p className="text-label font-medium text-foreground" data-oid="ac57e43e0e">Chief Architect</p>
        <p className="text-label font-medium text-muted-foreground" data-oid="68377df4ae">Firefly Builder</p>
      </div>

      <div className="col-span-8 row-start-2 self-end" data-oid="bf263b7137">
        <h1 className="font-display text-[length:min(15vw,27vh)] font-normal leading-[0.84] tracking-[-0.035em] text-foreground" data-oid="489f87213d">
          <span className="nd-rise -ml-[0.04em] block" style={{ animationDelay: "0.35s" }} data-oid="fd94bf477f">Nitesh</span>
          <span className="nd-rise block pl-[37.5%]" style={{ animationDelay: "0.5s" }} data-oid="62c338865b">Dodeja<span className="text-accent" data-oid="938d222de7">.</span></span>
        </h1>
      </div>

      <div className="nd-rise col-span-4 col-start-4 row-start-3" style={{ animationDelay: "0.7s" }} data-oid="202c701ddd">
        <p className="font-display text-[length:min(3.9vw,6.4vh)] font-normal leading-[0.95] tracking-[-0.035em] text-foreground" data-oid="863c2a4137">I design agents<br data-oid="bcaefce3b1" />that build software.</p>
      </div>

      <div className="nd-rise col-span-3 row-start-4 self-end" style={{ animationDelay: "0.85s" }} data-oid="fd646cc4d1">
        <p className="text-label font-medium text-foreground" data-oid="c5c7371777"><span className="text-muted-foreground" data-oid="de151ba121">Now</span>&nbsp; Building Firefly Builder</p>
        <p className="text-label font-medium text-muted-foreground" data-oid="0d2a343561">Delhi NCR · <time className="font-mono text-foreground tabular-nums" data-oid="80b41a1147">{time}</time> IST</p>
      </div>

      <div className="nd-rise col-span-1 col-start-8 row-span-3 row-start-2 flex items-end justify-end" style={{ animationDelay: "1s" }} data-oid="9ef3538480">
        <a href="#about" aria-label="Scroll to about" className="group relative block aspect-[461/667] w-full max-w-[200px] overflow-hidden bg-muted" data-oid="f97fa5034c">
          <img src={repoImg("avatar-e.jpg")} width={461} height={667} alt="Avatar of Nitesh Dodeja" className="h-full w-full object-cover grayscale transition-[filter,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:grayscale-0" onError={(event) => { event.currentTarget.hidden = true }} data-oid="d470f48985" />
          <span className="absolute bottom-ds-sm left-ds-sm rounded-button bg-background px-ds-sm py-ds-xs font-mono text-mono text-foreground" data-oid="af0198822c">↓ About</span>
        </a>
      </div>
    </section>
  )
}
