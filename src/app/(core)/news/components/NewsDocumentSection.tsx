"use client";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
  } from "@/components/ui/carousel"
import NewsCard from "./NewsCard";
import Reveal from "../../../../components/ui/reveal";
import { motion } from "framer-motion";
const techData = [
    {
        type: "Technology",
        title: "Enabling X-Redundancy in Message Discovery Servers using ROS2 Fast DDS",
        description: "This whitepaper explores the critical need for robust, scalable, and fault-tolerant communication in autonomous vehicle systems. It highlights the limitations of ROS2's default discovery protocol and introduces the Fast DDS Discovery Server as an advanced alternative.",
        image: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/white-2.webp",
        link: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/redundancy-whitepaper.pdf",
    },
    {
        type: "Technology",
        title: "Digital Twin for Self Driving Vehicle Application Testing",
        description: "This whitepaper explores how digital twin approaches and simulation tools can streamline testing in autonomous vehicle development. It highlights key open-source and proprietary simulators, compares their features, and offers insights into selecting the right tool for scenario-specific testing needs.",
        image: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/white-3.webp",
        link: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/twin-whitepaper.pdf",
    },
    {
        type: "Research",
        title: "Maximizing Mining Productivity with Self-Cleaning Autonomous Systems",
        description: "This whitepaper presents solutions for developing self-cleaning systems for autonomous vehicle sensors in harsh mining environments. Drawing on expertise in ADAS and multi-level autonomy, it highlights innovative technologies to maintain sensor performance, minimize downtime, and boost operational efficiency.",
        image: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/white-1.webp",
        link: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/mining-whitepaper.pdf",
    },
    
   
] 
export default function NewsDocumentSection() {
    return (
        <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}} className="font-sora flex flex-col gap-12 py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 bg-custom-black text-white">
            <div className="flex flex-col max-w-2xl gap-6">
                <Reveal>
                <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl"><span className="text-curious-blue">Our</span> Technology</h1>
                </Reveal>
                <Reveal>
                <p className="md:text-lg lg:text-xl">Explore our latest whitepapers to gain in-depth insights into the cutting-edge technologies, research, and solutions driving RoshAi forward. From autonomous systems to intelligent inspection, our whitepapers offer a closer look at the breakthroughs shaping industries. Stay informed, stay ahead.</p>
                </Reveal>
            </div>
            <Carousel className="relative">
                <CarouselContent className="py-4 -ml-6 md:-ml-8">
                    {techData.map((item, index) => (
                        <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-6 md:pl-8">
                            <NewsCard type={item.type} title={item.title} image={item.image} description={item.description} link={item.link} />
                        </CarouselItem> 
                    ))}
                </CarouselContent>
                <CarouselPrevious className="absolute -top-2 right-10 left-auto bg-white text-black"/>
                <CarouselNext className="absolute -top-2 right-0 left-auto bg-white text-black"/>
            </Carousel>
        </motion.section>
    )

}