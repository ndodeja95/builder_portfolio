import { SiteNav } from "../components/SiteNav"
import { Hero } from "../components/Hero"
import { About } from "../components/About"
import { WorkList } from "../components/WorkList"
import { AlsoShipped } from "../components/AlsoShipped"
import { Patents } from "../components/Patents"
import { SiteFooter } from "../components/SiteFooter"

export default function Index() {
  return (
    <main className="min-h-screen scroll-smooth bg-background font-sans text-foreground selection:bg-foreground selection:text-background" data-oid="97df6fbb3d" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <SiteNav />
      <Hero />
      <About />
      <WorkList />
      <AlsoShipped />
      <Patents />
      <SiteFooter />
    </main>
  )
}
