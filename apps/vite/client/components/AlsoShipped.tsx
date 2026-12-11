import { Plus } from "lucide-react"

const shipped = [
  { title: "Copy-paste vectors into Photoshop", note: "Cross-app, Photoshop 2022", year: "2021" },
  { title: "Enhanced Free Distort", note: "Delivered solo", year: "2019–21" },
  { title: "Background Save", note: "Core contributor", year: "2019–21" },
  { title: "Document verification & recovery", note: "Reliability", year: "2019–21" },
  { title: "AddressSanitizer adoption", note: "Crash reduction", year: "2019–21" },
  { title: "Server-side Illustrator for Adobe Stock", note: "Led enhancements", year: "2021–22" },
]

export function AlsoShipped() {
  return (
    <section aria-label="Also shipped" className="px-ds-lg pt-ds-xl" data-oid="f6a62b1267" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <details className="group border-b border-border" data-oid="e6cb77e4a1">
        <summary className="grid cursor-pointer list-none grid-cols-8 items-baseline gap-x-ds-md py-ds-md [&::-webkit-details-marker]:hidden" data-oid="3abcfc00c5">
          <span className="col-span-6 col-start-2 font-heading text-heading font-medium leading-[1.16] tracking-[-0.015em] text-foreground" data-oid="942b6940aa">Also shipped: 6 Illustrator & Photoshop features, 2019–22</span>
          <span className="col-span-1 col-start-8 flex items-center justify-end gap-ds-sm text-label font-medium text-muted-foreground" data-oid="1117a48e54">
            <span className="group-open:hidden" data-oid="c26b84a336">Show</span>
            <span className="hidden group-open:inline" data-oid="0f0f642677">Hide</span>
            <Plus className="h-4 w-4 transition-transform duration-300 group-open:rotate-45" data-oid="7df4618f65" />
          </span>
        </summary>
        <ul className="pb-ds-md" data-oid="e225385547">
          {shipped.map((s, index) => (
            <li key={s.title} className="grid grid-cols-8 items-baseline gap-x-ds-md border-t border-border py-ds-sm" data-oid="499c758497" data-oid-shared="true" data-oid-instance-targetable="true">
              <span className="col-span-1 font-mono text-mono text-muted-foreground" data-oid="2f24008dcc" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:662bb576ce6b|text">{String.fromCharCode(97 + index)}.</span>
              <span className="col-span-4 font-body text-body font-normal text-foreground" data-oid="0d02b0f764" data-oid-shared="true" data-oid-instance-targetable="true">{s.title}</span>
              <span className="col-span-2 text-label font-medium text-muted-foreground" data-oid="c693a4bce0" data-oid-shared="true" data-oid-instance-targetable="true">{s.note}</span>
              <span className="col-span-1 text-right text-label font-medium text-foreground" data-oid="d77811ee24" data-oid-shared="true" data-oid-instance-targetable="true">{s.year}</span>
            </li>
          ))}
        </ul>
      </details>
    </section>
  )
}
