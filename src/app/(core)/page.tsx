import React from 'react'
import Video_Section from '@/components/VideoSection'
import HeroSection from '@/components/HeroSection'
import FeatureSection from '@/components/FeatureSection'
import FeatureSectionTwo from '@/components/FeatureSectionTwo'
import CarouselSection from '@/components/CarouselSection'
// type Props = {}

function Home() {
  return (
    <main>
      <Video_Section />
      <HeroSection />
      <FeatureSection />
      <FeatureSectionTwo />
      <CarouselSection />
    </main>
  )
}

export default Home