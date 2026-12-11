import { repoImg } from "../lib/repoAssets"

export function About() {
  return (
    <section id="about" className="grid grid-cols-8 gap-x-ds-md px-ds-lg pt-ds-3xl" data-oid="d6b1e4740b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="col-span-3 flex flex-col justify-between border-t border-border pt-ds-md" data-oid="fcd739a7e6">
        <p className="font-mono text-mono text-muted-foreground" data-oid="713c22741b">(01) About</p>
        <div className="relative mt-ds-xl aspect-[4/5] w-full overflow-hidden bg-foreground" data-oid="b565668871">
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(90deg,transparent_0,transparent_calc(12.5%-1px),rgba(255,255,255,0.12)_calc(12.5%-1px),rgba(255,255,255,0.12)_12.5%)]" data-oid="2875ea2891" />
          <div className="absolute inset-x-0 top-0 flex justify-between p-ds-md" data-oid="7c02755bd9">
            <span className="font-mono text-mono text-background/60" data-oid="b8091bb344">Samsung → Adobe</span>
            <span className="font-mono text-mono text-background/60" data-oid="78b8fa2ab7">2016–2026</span>
          </div>
          <p className="absolute bottom-ds-md left-ds-md font-display text-[length:min(16vw,18rem)] font-normal leading-[0.8] tracking-[-0.035em] text-background" data-oid="739d77d280">ND</p>
          <span className="absolute bottom-ds-lg right-ds-md h-ds-lg w-ds-lg rounded-full bg-accent" aria-hidden="true" data-oid="0747d5beff" />
          <img src={repoImg("portrait.jpg")} width={820} height={1024} alt="Portrait of Nitesh Dodeja" loading="lazy" className="absolute inset-0 h-full w-full object-cover" onError={(event) => { event.currentTarget.hidden = true }} data-oid="96e6bce3db" />
        </div>
      </div>

      <div className="col-span-4 col-start-5 flex flex-col border-t border-border pt-ds-md" data-oid="e8a0dbf7e5">
        <h2 className="font-display text-[length:min(3.9vw,4.5rem)] font-normal leading-[0.95] tracking-[-0.035em] text-foreground" data-oid="4aeb9dd34c">From TV interfaces to vector engines to agents.</h2>
        <p className="mt-ds-lg max-w-[38rem] font-body text-body font-normal leading-[1.55] text-foreground" data-oid="dd37e24b97">I started building Smart TV apps at Samsung, then spent years inside Adobe Illustrator: first its core features, then the machine-learning models behind its generative tools. Today I architect agentic systems at Adobe, including Firefly Builder, where a prompt becomes a working app.</p>

        <dl className="mt-auto grid grid-cols-3 gap-x-ds-md pt-ds-xl" data-oid="8bde04650c">
          <div className="border-t border-border pt-ds-sm" data-oid="d6f12a8969">
            <dt className="text-label font-medium text-muted-foreground" data-oid="abcc0e8c5f">Adobe MAX</dt>
            <dd className="mt-ds-lg font-display text-[length:min(3vw,3.5rem)] font-normal leading-none tracking-[-0.035em] text-foreground" data-oid="6be0cb4935">7×</dd>
            <dd className="mt-ds-sm text-label font-medium text-foreground" data-oid="569cd40aa9">Every year, 2020–26</dd>
          </div>
          <div className="border-t border-border pt-ds-sm" data-oid="9d9293bb8b">
            <dt className="text-label font-medium text-muted-foreground" data-oid="2c720a1c14">US patents</dt>
            <dd className="mt-ds-lg font-display text-[length:min(3vw,3.5rem)] font-normal leading-none tracking-[-0.035em] text-foreground" data-oid="2fdc1e8134">11</dd>
            <dd className="mt-ds-sm text-label font-medium text-foreground" data-oid="2fd56b97ff">4 granted, 7 pending</dd>
          </div>
          <div className="border-t border-border pt-ds-sm" data-oid="53eaa14fff">
            <dt className="text-label font-medium text-muted-foreground" data-oid="7ccb9fba6c">At Adobe</dt>
            <dd className="mt-ds-lg font-display text-[length:min(3vw,3.5rem)] font-normal leading-none tracking-[-0.035em] text-foreground" data-oid="58c01481ff">2019</dd>
            <dd className="mt-ds-sm text-label font-medium text-foreground" data-oid="cdde20af67">Since joining</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
