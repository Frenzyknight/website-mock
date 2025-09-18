"use client"
import Image from "next/image";
import Reveal from "./ui/reveal";
import { motion } from "framer-motion";
export default function FeatureSection() {
  return (
    <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}}className="font-sora py-10 px-5 md:py-16 md:px-9 lg:py-28 lg:px-16 lg:gap-16 md:gap-12 lg:flex-row gap-8 flex flex-col-reverse">
      <div  className="flex-1 flex">
      <video src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/adas.mp4" className="rounded-xl object-cover aspect-square" autoPlay playsInline loop muted/>
      </div>
      <div className="flex justify-center flex-col gap-6 flex-1">
        <Reveal>
        <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl py-2">
          Our<span className="text-curious-blue"> Vision</span> for Redefining the Future of Autonomy.
        </h2>
        </Reveal>
        <Reveal>
        <p className="text-base md:text-lg lg:text-xl">
        RoshAi is dedicated to drive innovation and progress in the autonomous vehicle industry by Licensing Autonomy Software and groundbreaking solutions as a result of their decade-old research in the domain.</p>
        </Reveal>
        <Reveal>
        <div className="flex flex-col gap-3 text-sm md:text-base lg:text-lg ">
          <span className="flex gap-6 items-center font-sora"><div className="h-3 w-3 rounded-[50%] bg-curious-blue aspect-square"/>Our solutions bring self-driving capabilities closer to reality for both on-road and off-road industries.</span>
          <span className="flex gap-6 items-center font-sora"><div className="h-3 w-3 rounded-[50%] bg-curious-blue aspect-square"/> We foster transformative partnerships to advance autonomous vehicle technology.</span>
          <span className="flex gap-6 items-center font-sora"><div className="h-3 w-3 rounded-[50%] bg-curious-blue aspect-square"/>We provide a Vehicle and Sensor Agnostic Autonomy Operating System with a data-first, end-to-end self-driving network architecture.</span>
        </div>
        </Reveal>
      </div>
    </motion.section>
  )
}