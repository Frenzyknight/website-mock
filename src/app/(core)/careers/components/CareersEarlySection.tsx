"use client"
import Image from "next/image"
import { motion } from "framer-motion"
import Reveal from "@/components/ui/reveal"
export default function CareersEarlySection() {
    return (
        <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}} className="font-sora min-h-screen flex flex-col md:flex-row justify-center items-center gap-6 md:gap-16 py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 xl:py-24 ">
            <div className="flex flex-col gap-6 justify-center flex-1">
            <Reveal>
            <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl"><span className="text-curious-blue">Launch</span> Your Career with Rosh<span className="text-curious-blue">Ai's</span> Internship <span className="text-curious-blue">Program</span></h1>
            </Reveal>
            <Reveal>
            <p className="md:text-lg lg:text-xl">We are committed to nurturing the next generation of innovators through our comprehensive internship and early career programs. These initiatives offer students and recent graduates hands-on experience and mentorship from industry experts in the field of autonomous technology.
            Participants engage in real-world projects, contributing to the development of AI-driven solutions and business strategies. Collaborating with a diverse team, interns build valuable skills and gain insights into the forefront of AI and autonomous systems. </p>
            </Reveal>
            <motion.a href="#job-section" whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="text-white font-medium w-fit px-8 py-3 rounded-lg bg-curious-blue">Apply Now</motion.a>
            </div>
            <div className="flex flex-1">
                <Image src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/early-careers.webp" alt="some image" className="object-cover w-full h-full aspect-square rounded-lg md:rounded-2xl" width={6720} height={4480}/>
            </div>
            
        </motion.section>
    )

}