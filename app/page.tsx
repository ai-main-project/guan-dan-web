import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { SectionDeck } from "@/components/section-deck"
import { SectionGoal } from "@/components/section-goal"
import { SectionHandTypes } from "@/components/section-hand-types"
import { SectionGameplay } from "@/components/section-gameplay"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <div id="top" className="grain min-h-screen">
      <Nav />
      <main>
        <Hero />
        <SectionDeck />
        <SectionGoal />
        <SectionHandTypes />
        <SectionGameplay />
      </main>
      <Footer />
    </div>
  )
}
