import TimelineSection from "@/app/(core)/about/components/AboutTimelineSection"
import AboutHeadingSection from "@/app/(core)/about/components/AboutHeadingSection"
import AboutHeroSection from "@/app/(core)/about/components/AboutHeroSection"
import AboutStatsSection from "@/app/(core)/about/components/AboutStatsSection"
import AboutSafetySection from "@/app/(core)/about/components/AboutSafetySection"
import AboutHeroMobile from "@/app/(core)/about/components/AboutHeroMobile"
export default function About() {
  return (
    <main>
      <AboutHeadingSection />
      <AboutHeroSection />
      <AboutHeroMobile />
      <TimelineSection />
      <AboutStatsSection />
      <AboutSafetySection />
    </main>
  )
}
