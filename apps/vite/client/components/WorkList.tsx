import { useRef, useState } from "react"
import { ArrowUpRight, Plus } from "lucide-react"
import { repoImg } from "../lib/repoAssets"

type Work = { title: string; co?: string; what: string; role: string; year: string; blurb: string; className?: string; image?: { file: string; w: number; h: number; alt: string } }

const works: Work[] = [
  { title: "Firefly Builder", what: "Prompt → working app", role: "Chief Architect", year: "2026", blurb: "An AI website and app builder in Adobe Firefly that turns prompts, references and brand guidelines into interactive, on-brand prototypes on a canvas — and exports them as code.", image: { file: "firefly-builder-max.jpg", w: 1200, h: 640, alt: "Firefly Builder on the Adobe MAX 2026 stage" } },
  { title: "Illustrator MCP Server", what: "AI agents working inside Illustrator", role: "Agentic AI Architect", year: "2026", blurb: "A built-in MCP server that lets AI agents like Cursor, Claude Code and Codex work directly in Illustrator, with 40 tools from artboards and layers to export.", image: { file: "mcp-keynote.jpg", w: 888, h: 500, alt: "Illustrator MCP Server shown at an Adobe keynote" } },
  { title: "Express AI Assistant", what: "Edit photos by describing them", role: "Senior ML Engineer", year: "2025", blurb: "A conversational assistant in Adobe Express that creates and edits designs from plain language, with deep image-editing abilities.", image: { file: "express-replace-prompt.jpg", w: 1201, h: 900, alt: "Express AI Assistant replacing an object from a prompt" } },
  { title: "Generative Shape Fill", what: "Rough shape → detailed vector fill", role: "ML Engineer", year: "2025", blurb: "Draw a rough shape and Illustrator fills it with detailed vector art that follows its outline.", image: { file: "shape-fill-demo.jpg", w: 720, h: 540, alt: "Generative Shape Fill demo in Illustrator" } },
  { title: "Project Remix A Lot", what: "Sketch → layout, any size", role: "ML Engineer · Inventor", year: "2024", blurb: "An Adobe MAX 2024 Sneak: generative AI in Illustrator that turns a rough sketch into an editable layout and remixes it to any size.", image: { file: "remix-poster.jpg", w: 1600, h: 900, alt: "Project Remix A Lot poster" } },
  { title: "Text to Vector Graphic", what: "Generated art, cleanly grouped vectors", role: "Computer Scientist II · ML Engineer", year: "2023–25", blurb: "Prompt-to-vector generation in Illustrator: a text prompt becomes editable vector scenes, subjects and icons, arranged in clean layers and groups." },
  { title: "Generative Recolor", what: "Illustrator's first Firefly feature", role: "Computer Scientist II", year: "2023", blurb: "Illustrator's first Firefly-powered generative feature: describe a palette or mood in words and recolour vector artwork to match." },
  { title: "Share for Review", what: "Feedback by link, no export", role: "Computer Scientist", year: "2021–23", blurb: "Browser-based review for Illustrator: share a link, collect pinned comments, and read and resolve them in Illustrator's Comments panel." },
  { title: "Recolor Artwork", what: "Palettes pulled from any image", role: "Member of Technical Staff II", year: "2020", blurb: "A reimagined Recolor dialog in Illustrator 25.0, with a Color Theme Picker that pulls palettes from art or photos on the canvas." },
  { title: "Unlock Objects on Canvas", what: "One-click unlock on canvas", role: "Member of Technical Staff II", year: "2020", blurb: "Unlock a locked object where it sits: click the lock icon on the canvas instead of hunting for it in the Layers panel.", image: { file: "unlock-objects.gif", w: 891, h: 576, alt: "Unlocking an object from the canvas lock icon" } },
  { title: "Tune Station", co: "Samsung TV", what: "iF-awarded TV music player", role: "Lead UI Developer", year: "2019", blurb: "A music player for Samsung Smart TVs that turns an idle TV into a skeuomorphic music system. Winner of an iF Design Award.", image: { file: "tune-station.jpg", w: 1600, h: 960, alt: "Tune Station music player on a Samsung TV" } },
  { title: "Auto Data Backup", co: "Samsung TV", what: "Phone photos backed up to TV", role: "UI Developer", year: "2018", blurb: "An India-only Samsung Smart TV feature that backs up a phone's photos and videos to a drive on the TV when the phone comes home.", image: { file: "home-cloud-cover.png", w: 720, h: 720, alt: "Auto Data Backup cover" } },
]

export function WorkList() {
  const [open, setOpen] = useState<number | null>(0)
  const [hovering, setHovering] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const listRef = useRef<HTMLDivElement>(null)

  return (
    <section id="work" className="relative pt-ds-3xl" data-oid="bb3afa6a24" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="grid grid-cols-8 items-end gap-x-ds-md px-ds-lg pb-ds-lg" data-oid="68dc5318e3">
        <p className="col-span-1 font-mono text-mono text-muted-foreground" data-oid="5bccee6d37">(02)</p>
        <h2 className="col-span-4 col-start-2 font-display text-[length:min(9vw,10rem)] font-normal leading-[0.86] tracking-[-0.035em] text-foreground" data-oid="9799c60263">Work</h2>
        <p className="col-span-2 col-start-7 text-right font-mono text-mono text-muted-foreground" data-oid="0591f632cb">12 projects · 2018–2026</p>
      </div>

      <div
        ref={listRef}
        className="relative px-ds-lg"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
        onMouseMove={(e) => {
          const r = listRef.current?.getBoundingClientRect()
          if (r) setPos({ x: e.clientX - r.left, y: e.clientY - r.top })
        }} data-oid="a087ae4a66"
      >
        <ul className="group/list" data-oid="a15b95d2fa">
        {works.map((w, index) => (
          <li key={w.title} className={"border-t border-border last:border-b " + (w.className ?? "")} data-oid="dfa812d5fd" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-classname-dynamic="true">
            <button
              type="button"
              aria-expanded={open === index}
              onClick={() => setOpen(open === index ? null : index)}
              className="group/row grid w-full cursor-none grid-cols-8 items-baseline gap-x-ds-md py-ds-lg text-left text-foreground transition-colors duration-300 group-hover/list:text-muted-foreground hover:text-foreground" data-oid="14080e3c39" data-oid-shared="true" data-oid-instance-targetable="true"
            >
              <span className="col-span-1 font-mono text-mono" data-oid="7efcec5c6c" data-oid-shared="true" data-oid-instance-targetable="true">{String(index + 1).padStart(2, "0")}</span>
              <span className="col-span-4 font-display text-[length:min(3.6vw,4rem)] font-normal leading-none tracking-[-0.035em] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/row:translate-x-ds-sm" data-oid="5e1495e342" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:94bee462b70d|expression:e3cb34b3ed97">
                {w.title}
                {w.co ? <sup className="ml-ds-sm align-super font-mono text-mono tracking-normal text-muted-foreground" data-oid="adca0c5b8f" data-oid-shared="true">{w.co}</sup> : null}
              </span>
              <span className="col-span-2 text-label font-medium" data-oid="a9c7dcf1f8" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:0b513b1f512f|element:span">
                {w.what}
                <span className="mt-ds-xs block text-muted-foreground" data-oid="88fc0aa69d" data-oid-shared="true" data-oid-instance-targetable="true">{w.role}</span>
              </span>
              <span className="col-span-1 flex items-baseline justify-end gap-ds-sm text-label font-medium" data-oid="50d24d7a0f" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false">
                {w.year}
                <Plus className="h-4 w-4 self-center transition-transform duration-300 group-aria-expanded/row:rotate-45" data-oid="9efc9f696c" data-oid-shared="true" data-oid-instance-targetable="true" />
              </span>
            </button>
            <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] data-[open=true]:grid-rows-[1fr]" data-open={open === index} data-oid="fe571ecc12" data-oid-shared="true" data-oid-instance-targetable="true">
              <div className="overflow-hidden" data-oid="e627b15927" data-oid-shared="true" data-oid-instance-targetable="true">
                <div className="grid grid-cols-8 gap-x-ds-md pb-ds-lg" data-oid="1969ecc9c4" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:div|expression:5f8ee633f578">
                  <div className="col-span-3 col-start-2 flex flex-col justify-between gap-ds-lg" data-oid="b0876a87b1" data-oid-shared="true" data-oid-instance-targetable="true">
                    <p className="max-w-[44rem] font-body text-body font-normal leading-[1.55] text-foreground" data-oid="4ab772727a" data-oid-shared="true" data-oid-instance-targetable="true">{w.blurb}</p>
                    <p className="font-mono text-mono text-muted-foreground" data-oid="145cf1200c" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:c3919224dc3a|text|expression:ce79bef832bd">{w.co ?? "Adobe"} · {w.year}</p>
                  </div>
                  {w.image ? (
                    <figure className="col-span-3 col-start-6 overflow-hidden bg-muted" style={{ aspectRatio: `${w.image.w} / ${w.image.h}` }} data-oid="634ee8af8c" data-oid-shared="true" data-oid-style-dynamic="aspectRatio">
                      <img src={repoImg(w.image.file)} width={w.image.w} height={w.image.h} alt={w.image.alt} loading="lazy" className="h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true }} data-oid="d08a8e7a88" data-oid-shared="true" />
                    </figure>
                  ) : null}
                </div>
              </div>
            </div>
          </li>
        ))}
        </ul>

        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 z-10"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px)` }} data-oid="747fdd0421" data-oid-style-dynamic="transform"
        >
          <div
            data-on={hovering}
            className="flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 scale-0 items-center justify-center rounded-full bg-accent transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] data-[on=true]:scale-100" data-oid="0bfabacce1"
          >
            <span className="flex items-center gap-ds-xs text-label font-medium text-accent-foreground" data-oid="0a8552c9fd">Open <ArrowUpRight className="h-4 w-4" data-oid="aa434d1bd6" /></span>
          </div>
        </div>
      </div>
    </section>
  )
}
