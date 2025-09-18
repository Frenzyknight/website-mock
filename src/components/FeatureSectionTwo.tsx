"use client";
import Image from "next/image";
import Reveal from "./ui/reveal";
import {motion} from "framer-motion";
import ReactCompareImage from 'react-compare-image';
export default function FeatureSectionTwo() {
  return (
    <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}} className="font-sora py-10 px-5 md:py-16 md:px-9 lg:py-28 lg:px-16 lg:gap-16 md:gap-12 lg:flex-row gap-8 flex flex-col bg-custom-black text-white">
      <div className="flex justify-center flex-col gap-6 flex-1">
        <Reveal>
        <h2 className="font-bold text-3xl md:text-4xl lg:text-5xl py-2">
          Rosh<span className="text-curious-blue">Ai </span>: Your Partner in Next-Generation <span className="text-curious-blue">Mobility</span>
        </h2>
        </Reveal>
        <Reveal>
        <p className="text-base md:text-lg lg:text-xl">
        RoshAi is a trusted leader in autonomous vehicle development, with over 15 years of expertise in building and optimizing self-driving technology for diverse road scenarios.        </p>
        </Reveal>
        <Reveal>
        <div className="flex flex-col text-sm md:text-base lg:text-lg gap-3">
          <div className="flex gap-6 items-center font-sora"><div className="h-3 w-3 rounded-[50%] bg-curious-blue aspect-square"/>21+ years of hands-on experience in autonomous vehicle development for Indian road conditions.</div>
          <div className="flex gap-6 items-center font-sora"><div className="h-3 w-3 rounded-[50%] bg-curious-blue aspect-square"/>Partnering with global automotive leaders for development, deployment, and validation of autonomous systems.</div>
          <div className="flex gap-6 items-center font-sora"><div className="h-3 w-3 rounded-[50%] bg-curious-blue aspect-square"/>Deep expertise in autonomy control software, including planning, navigation, localization, and fleet management.</div>
        </div>
        </Reveal>
      </div>
      <div  className="flex-1 flex">
        <div className="rounded-3xl overflow-hidden w-full">
          <ReactCompareImage 
            leftImage="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/carAfter.webp" 
            rightImage="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/carBefore.webp"
            leftImageCss={{ borderRadius: '24px' }}
            rightImageCss={{ borderRadius: '24px' }}
          />
        </div>
      </div>
    </motion.section>
  )
}