"use client"
import React from 'react'
import FeatureCard from '../../../../components/ui/FeatureCard'
import { motion } from "motion/react"
import Reveal from '../../../../components/ui/reveal'
const notifications = [
  {
    title: "Where Innovation Meets Passion",
    description: "At RoshAi, we’re not just building deep tech — we’re building a movement. A place where innovation, trust, and excellence aren’t just values on the wall, but part of our everyday rhythm. We're solving some of the most complex problems in autonomy and AI — and we’re having a great time doing it.",
    img: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/work-1.webp"
  },
  {
    title: "Make Room for Fun",
    description: "We believe that fun and innovation go hand-in-hand. Whether it’s spontaneous brainstorming, team jams, coffee-fueled breakthroughs, or just geeking out over the latest AI trends — joy is built into our process.It’s not about clocking in; it’s about showing up for something you believe in, and finding moments of fun along the way.",
    img: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/work-2.webp"
  },
  {
    title: "Wellbeing Is a Priority",
    description: "We care about our people — not just as professionals, but as human beings. That’s why we invest in comprehensive health plans, wellness programs, and a work environment that supports your life, not just your to-do list. Whether it’s mental wellness, fitness, or just taking time to recharge, we make space for what matters. Because balance isn’t a benefit — it’s a necessity.",
    img: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/work-3.webp"
  },
  
]

export default function CareersFeatureTwoSection() {

  return (
    <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}} className='min-h-screen font-sora py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 xl:py-24 text-center bg-custom-black text-white'>
    <div className='flex flex-col items-center'>
      <Reveal>
      <h2 className='font-bold text-3xl md:text-4xl lg:text-5xl max-w-2xl'>
      <span className='text-curious-blue'>Life</span>  at Rosh<span className='text-curious-blue'>Ai</span>
      </h2>
      </Reveal>
      <Reveal>
      <p className='mt-4 md:mt-4.5 lg:mt-5 text-base md:text-lg lg:text-xl max-w-2xl'>Driven by Passion. Powered by People.</p>
      </Reveal>
    </div>
    <motion.div initial={{opacity: 0}} whileInView={{opacity: 1}}>
      <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-12 mt-12 md:mt-16 lg:mt-20'>
        {notifications.map((notification, index) => (
          <FeatureCard key={index} img={notification.img} title={notification.title} description={notification.description} />
        ))}
      </div>
    </motion.div>

    </motion.section>
  )
}