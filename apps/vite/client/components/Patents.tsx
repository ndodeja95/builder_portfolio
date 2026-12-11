import { ArrowUpRight, Plus } from "lucide-react"

type Patent = { title: string; number: string; year: string; url: string; topic: string }

const granted: Patent[] = [
  { topic: "Recolor Artwork / Color", title: "Selective extraction of color attributes from digital images", number: "US11557110B2", year: "2023", url: "https://patents.google.com/patent/US11557110B2/en" },
  { topic: "Recolor Artwork / Color", title: "Generating and adjusting a proportional palette of dominant colors in a vector artwork", number: "US11410346B1", year: "2022", url: "https://patents.google.com/patent/US11410346B1/en" },
  { topic: "Design Variants & Review", title: "Generating multistate vector objects for variant review and application", number: "US12373792B2", year: "2025", url: "https://patents.google.com/patent/US12373792B2/en" },
  { topic: "Design patent (UI icon)", title: "Display screen or portion thereof with icon (design patent)", number: "USD969141S1", year: "2022", url: "https://patents.google.com/patent/USD969141S1/en" },
]

const pending: Patent[] = [
  { topic: "Text to Vector / Segmentation", title: "Hierarchical semantic grouping in image vectorization", number: "US20250391068A1", year: "Filed 2024", url: "https://patents.google.com/patent/US20250391068A1/en" },
  { topic: "Text to Vector / Segmentation", title: "Generating segmentations of semantically relevant objects from vector images using vector hierarchy searching", number: "US20260087636A1", year: "Filed 2024", url: "https://patents.google.com/patent/US20260087636A1/en" },
  { topic: "Text to Vector / Segmentation", title: "Real time image segmentation", number: "US20260170654A1", year: "Filed 2024", url: "https://patents.google.com/patent/US20260170654A1/en" },
  { topic: "Text to Vector / Segmentation", title: "Semantically selecting objects in vector-based designs", number: "US20260289848A1", year: "Filed 2025", url: "https://image-ppubs.uspto.gov/dirsearch-public/print/downloadPdf/20260289848" },
  { topic: "Project Remix / Layout", title: "Automated inference and evaluation of design relations for elements of a design", number: "US20250086373A1", year: "Filed 2023", url: "https://patents.google.com/patent/US20250086373A1/en" },
  { topic: "Project Remix / Layout", title: "Generating design layouts with different aspect ratios using a custom generative transformer model", number: "US20260212554A1", year: "Filed 2025", url: "https://patents.google.com/patent/US20260212554A1/en" },
  { topic: "Project Remix / Layout", title: "Generating layered digital designs from sketches using deep learning", number: "US20260237116A1", year: "Filed 2025", url: "https://patents.google.com/patent/US20260237116A1/en" },
]

export function Patents() {
  return (
    <section id="patents" className="pt-ds-3xl" data-oid="c630dcb6e2" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="grid grid-cols-8 items-end gap-x-ds-md px-ds-lg pb-ds-lg" data-oid="6719a5f010">
        <p className="col-span-1 font-mono text-mono text-muted-foreground" data-oid="6a2d86a17f">(03)</p>
        <h2 className="col-span-4 col-start-2 font-display text-[length:min(9vw,10rem)] font-normal leading-[0.86] tracking-[-0.035em] text-foreground" data-oid="9e1ebe95b2">Patents</h2>
        <p className="col-span-2 col-start-7 text-right font-mono text-mono text-muted-foreground" data-oid="d7d9917cd7"><span className="text-accent" data-oid="f4676b6ac9">4 granted</span> · 7 pending</p>
      </div>

      <ul className="group/pl px-ds-lg" data-oid="7d6b4b2c44">
        {granted.map((p) => (
          <li key={p.number} className="border-t border-border" data-oid="9572b323ed" data-oid-shared="true" data-oid-instance-targetable="true">
            <a href={p.url} target="_blank" rel="noopener noreferrer" className="group/p grid grid-cols-8 items-baseline gap-x-ds-md py-ds-md text-foreground transition-colors duration-300 group-hover/pl:text-muted-foreground hover:text-foreground" data-oid="b026be5e00" data-oid-shared="true" data-oid-instance-targetable="true">
              <span className="col-span-1 text-label font-medium text-muted-foreground" data-oid="a8d2a879e4" data-oid-shared="true" data-oid-instance-targetable="true">{p.topic}</span>
              <span className="col-span-4 font-heading text-heading font-medium leading-[1.16] tracking-[-0.015em]" data-oid="983621271a" data-oid-shared="true" data-oid-instance-targetable="true">{p.title}</span>
              <span className="col-span-2 flex items-center gap-ds-sm font-mono text-mono" data-oid="2ea77a4001" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="element:span|text|expression:326266996060"><span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" data-oid="ab5d854ced" data-oid-shared="true" data-oid-instance-targetable="true" />Granted · {p.number}</span>
              <span className="col-span-1 flex items-center justify-end gap-ds-sm text-label font-medium" data-oid="8b9e9512b2" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false">{p.year}<ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/p:-translate-y-0.5 group-hover/p:translate-x-0.5" data-oid="cdf0c381ef" data-oid-shared="true" data-oid-instance-targetable="true" /></span>
            </a>
          </li>
        ))}
      </ul>

      <div className="px-ds-lg" data-oid="c44c75a431">
        <details className="group border-y border-border" data-oid="eb0c250478">
          <summary className="grid cursor-pointer list-none grid-cols-8 items-baseline gap-x-ds-md py-ds-md [&::-webkit-details-marker]:hidden" data-oid="a193b90229">
            <span className="col-span-6 col-start-2 font-heading text-heading font-medium leading-[1.16] tracking-[-0.015em] text-foreground" data-oid="51064c0dd1">7 pending applications</span>
            <span className="col-span-1 col-start-8 flex items-center justify-end gap-ds-sm text-label font-medium text-muted-foreground" data-oid="0d898a7a8a">
              <span className="group-open:hidden" data-oid="123c58f712">Show</span>
              <span className="hidden group-open:inline" data-oid="3c0fa76c02">Hide</span>
              <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" data-oid="af39305212" />
            </span>
          </summary>
          <ul className="pb-ds-sm" data-oid="3805ab769f">
            {pending.map((p, index) => (
              <li key={p.number} className="border-t border-border" data-oid="7e4563a649" data-oid-shared="true" data-oid-instance-targetable="true">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="group/p grid grid-cols-8 items-baseline gap-x-ds-md py-ds-sm text-foreground hover:text-muted-foreground" data-oid="39f6762dfd" data-oid-shared="true" data-oid-instance-targetable="true">
                  <span className="col-span-1 text-label font-medium text-muted-foreground" data-oid="c5ed577fba" data-oid-shared="true" data-oid-instance-targetable="true">{index === 0 || pending[index - 1].topic !== p.topic ? p.topic : ""}</span>
                  <span className="col-span-4 font-body text-body font-normal" data-oid="10b92b5832" data-oid-shared="true" data-oid-instance-targetable="true">{p.title}</span>
                  <span className="col-span-2 font-mono text-mono text-muted-foreground" data-oid="22ac81e310" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="text|expression:326266996060">Pending · {p.number}</span>
                  <span className="col-span-1 flex items-center justify-end gap-ds-sm text-label font-medium" data-oid="3297cf4045" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false">{p.year}<ArrowUpRight className="h-4 w-4" data-oid="a283c43955" data-oid-shared="true" data-oid-instance-targetable="true" /></span>
                </a>
              </li>
            ))}
          </ul>
        </details>
      </div>
    </section>
  )
}
