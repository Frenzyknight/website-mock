"use client"
import Image from "next/image"
import { motion } from "framer-motion"
import Reveal from "@/components/ui/reveal"
export default function CareersFeatureSection() {
    return (
        // <section className="h-screen font-sora py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 flex flex-col md:flex-row-reverse gap-10 md:gap-16 bg-custom-black">
        //     <div className="flex flex-col gap-6 justify-center flex-1">
        //     <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl text-white">Do <span className="text-curious-blue">Work</span> You&apos;ll Fall in <span className="text-curious-blue">Love</span> With</h1>
        //     <p className="text-base md:text-lg text-white">Work at RoshAi is more than just a job — it&apos;s a playground for your curiosity. When you&apos;re surrounded by people who are passionate, driven, and genuinely excited about what they do, every day feels like the start of something big. From writing code that drives driverless vehicles to designing the future of human-machine interaction — you&apos;ll be in the thick of it, hands-on with innovation that matters.</p>
        //     </div>
        //     <div className="flex flex-1">
        //         <Image src="/careers.jpg" alt="some image" className="object-cover aspect-square rounded-lg md:rounded-2xl" width={6720} height={4480}/>
        //     </div>
        // </section>
        <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}} className="font-sora min-h-screen flex flex-col md:flex-row-reverse justify-center items-center gap-6 md:gap-16 py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 xl:py-24 bg-custom-black">
            <div className="flex flex-col gap-6 justify-center flex-1 text-white">
            <Reveal>
            <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl">Do <span className="text-curious-blue">Work</span> You&apos;ll Fall in <span className="text-curious-blue">Love</span> With</h1>
            </Reveal>
            <Reveal>
            <p className="text-base md:text-lg lg:text-xl">Work at RoshAi is more than just a job — it&apos;s a playground for your curiosity. When you&apos;re surrounded by people who are passionate, driven, and genuinely excited about what they do, every day feels like the start of something big. From writing code that drives driverless vehicles to designing the future of human-machine interaction — you&apos;ll be in the thick of it, hands-on with innovation that matters.</p>
            </Reveal>
            </div>
            <div className="flex flex-1">
                <Image src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/careers.webp" loading="lazy" alt="some image" className="object-cover w-full h-full aspect-square rounded-lg md:rounded-2xl" width={6720} height={4480}/>
            </div>
        </motion.section>
    )

}