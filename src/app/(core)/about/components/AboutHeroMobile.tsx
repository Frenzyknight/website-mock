"use client";
import Image from "next/image";
import Reveal from "../../../../components/ui/reveal";
import { motion } from "framer-motion"
export default function AboutHeroMobile() {
  return (
    <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}} className="md:hidden font-sora py-12 px-5 flex flex-col gap-6 bg-custom-black text-white">
        <div className="flex w-full">
            <Image src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/roshy.webp" loading="lazy" width={800} height={800} alt="mason" className="object-cover rounded-2xl" />
        </div>
        <div className="flex flex-col mt-6">
            <Reveal>
            <h1 className="font-bold text-2xl">Dr.<span className="text-curious-blue">Roshy</span> John</h1>
            </Reveal>
            <Reveal>
            <p className="font-medium text-gray-400">Founder & CEO</p>
            </Reveal>
            <Reveal>
            <p className=" text-sm mt-4">Dr. Roshy John, a pioneer in autonomous mobility, has over 20 years of experience in Robotics and AI, leading groundbreaking innovations in driverless technology. Recognized by NASSCOM as “The Man who Kickstarted India's Driverless Car Revolution,” Dr. Roshy holds 40+ international patents pending and has a proven track record of delivering multi-million-dollar AI automation deals, playing a pivotal role in shaping the future of smart mobility. <br/> <br/> As the former Global Head of Robotics at TCS, he developed AI platforms across industries, enabling large-scale adoption of intelligent automation. Passionate about fostering innovation, Dr. Roshy envisions empowering the next generation to transform India into a global leader in advanced technology.
            </p>
            </Reveal>
        </div>
        <div className="flex w-full">
            <Image src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/rajaram.webp" loading="lazy" width={800} height={800} alt="mason" className="object-cover rounded-2xl" />
        </div>
        <div className="flex flex-col mt-6">
            <Reveal>
            <h1 className="font-bold text-2xl"><span className="text-curious-blue">Rajaram</span> Moorthy</h1>
            </Reveal>
            <Reveal>
            <p className="font-medium text-gray-400">Co-Founder & CTO</p>
            </Reveal>
            <Reveal>
            <p className="text-sm mt-4">Rajaram Moorthy, a visionary leader in autonomous mobility, has 19+ years of experience in Robotics and AI, driving innovation in driverless technology. With 3 international patents in Autonomous Vehicles, AI, and Robotics, he has played a key role in advancing smart mobility solutions.<br/> <br/> As a former Chief Architect and Director of AI & Robotics, he has worked with 100+ global customers, shaping autonomous vehicle subsystems and AI-driven advancements. Passionate about next-gen technology, he is committed to pushing the boundaries of autonomous mobility and intelligent automation.
            </p>
            </Reveal>
        </div>

    </motion.section>
  )

}