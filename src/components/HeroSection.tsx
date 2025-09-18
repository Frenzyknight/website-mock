"use client"
import React from 'react'
import FeatureCard from './ui/FeatureCard'
import { motion } from "motion/react"
import Reveal from './ui/reveal'
const notifications = [
  {
    title: "AI-Powered Full-Stack Autonomy for Industrial Vehicles",
    description: "A modular, retrofit-ready software and hardware stack enabling Level 4 autonomous driving for trucks, buses, and passenger cars. It features end-to-end ML-driven decision-making, real-time perception, planning, and control, and is adaptable to both ICE and EV platforms. Ideal for logistics, mining, ports, and factory yards.",
    img: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/autonomy.webp"
  },
  {
    title: "5G-Enabled AI Fleet Management Systems",
    description: "A 5G-powered fleet management system integrating real-time data from autonomous vehicles for predictive maintenance, route optimization, and monitoring. It features AI-driven diagnostics, real-time tracking, and scalability for fleets of all sizes. Ideal for logistics, transportation, and autonomous fleet operators.",
    img: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/fleet.webp"
  },
  {
    title: "General Perception Intelligence (GPI) Framework",
    description: "An AI-powered vision and sensor fusion framework for industrial-grade perception. It integrates vision, LiDAR, radar, and polarized light with an ML pipeline for detection, classification, and decision-making. Scalable from edge to cloud, it enables quality control, autonomy, and smart monitoring.",
    img: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/gpi.webp"
  },
]

export default function HeroSection() {
  return (
    <section className='font-sora py-10 px-5 md:py-20 md:px-9 lg:py-28 lg:px-16 bg-custom-black text-white'>
    <div className=' md:max-w-2xl lg:max-w-3xl'>
      <Reveal>
      <motion.h2 initial={{opacity: 0}} whileInView={{opacity: 1}} className='font-bold text-3xl md:text-4xl lg:text-5xl'>
      <span className='text-curious-blue'>Transforming</span> Industries with Smart Solutions
      </motion.h2>
      </Reveal>
      <Reveal>
      <motion.p initial={{opacity: 0}} whileInView={{opacity: 1}} className='mt-4 md:mt-4.5 lg:mt-5 text-base md:text-lg lg:text-xl'>
      RoshAi delivers intelligent, future-ready technologies that drive efficiency and automation across industries. Our advanced solutions are designed to streamline operations, boost productivity, and enable smarter decision-making.
      </motion.p>
      </Reveal>
    </div>
    <motion.div initial={{opacity: 0}} whileInView={{opacity: 1}}>
      <div className='grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 gap-12 mt-12 md:mt-16 lg:mt-20'>
        {notifications.map((notification, index) => (
          <FeatureCard key={index} img={notification.img} title={notification.title} description={notification.description} />
        ))}
      </div>
    </motion.div>
    </section>
  )
}