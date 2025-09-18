// import Image from "next/image";

"use client";
import Carousel from "@/components/ui/carousel-image";
import {motion} from "framer-motion";
import Reveal from "./ui/reveal";
export default function CarouselSection() {
  const slideData = [
    {
      title: "Mystic Mountains",
      src: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/img-2.webp",
    },
    {
      title: "Urban Dreams",
      src: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/img-1.webp",
    },
    {
      title: "Neon Nights",
      src: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/img-3.webp",
    },
    {
      title: "Desert Whispers",
      src: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/img-4.webp",
    },
    {
      title: "Desert Whispers",
      src: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/img-5.webp",
    },
    {
      title: "Desert Whispers",
      src: "https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/img-6.webp",
    },
  ];
  return (
    <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}} className="font-sora py-16 px-5 md:py-16 md:px-9 lg:py-28 lg:px-16 flex flex-col items-center">
      <Reveal>
      <h2 className="text-center font-bold text-3xl md:text-4xl lg:text-5xl max-w-xs md:max-w-full">
        The <span className="text-curious-blue">Road</span> to Autonomy 
      </h2>
      </Reveal>
      <Reveal>
      <p className="text-center mt-4 md:mt-4.5 lg:mt-5 mb-16 text-base md:text-lg lg:text-xl">Explore our cutting-edge vehicles and technology in action.</p>
      </Reveal>
    <div className="relative overflow-hidden w-full h-full">
      <Carousel slides={slideData} />
    </div>
    </motion.section>
  );
}
