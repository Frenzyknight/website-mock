// import SlidingWindow from "@/components/Test"
"use client";
import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp } from "lucide-react";

const ManufacturingSection = () => {
  return (
    <div className="bg-white">
      <TextParallaxContent
        imgUrl="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/Manufacturing.webp"
      >
        <ExampleContent />
      </TextParallaxContent>
    </div>
  );
};

const IMG_PADDING = 12;

const TextParallaxContent = ({ 
  imgUrl, 
  children 
}: {
  imgUrl: string;
  children: React.ReactNode;
}) => {
  return (
    <div
      style={{
        paddingLeft: IMG_PADDING,
        paddingRight: IMG_PADDING,
      }}
    >
      <div className="relative h-[150vh] mt-16">
        <StickyImage imgUrl={imgUrl} />
        <OverlayCopy />
      </div>
      {children}
    </div>
  );
};

const StickyImage = ({ imgUrl }: { imgUrl: string }) => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["end end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <motion.div
      style={{
        backgroundImage: `url(${imgUrl})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: `calc(100vh - ${IMG_PADDING * 2}px)`,
        top: IMG_PADDING,
        scale,
      }}
      ref={targetRef}
      className="sticky z-0 overflow-hidden rounded-3xl"
    >
      <motion.div
        className="absolute inset-0 bg-neutral-950/70"
        style={{
          opacity,
        }}
      />
    </motion.div>
  );
};

const OverlayCopy = () => {
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [250, -250]);
  const opacity = useTransform(scrollYProgress, [0.25, 0.5, 0.75], [0, 1, 0]);

  return (
    <motion.div
      style={{
        y,
        opacity,
      }}
      ref={targetRef}
      className="absolute left-0 top-0 flex h-screen w-full flex-col items-center justify-center text-white"
    >
      <p className="text-center font-sora text-3xl md:text-4xl font-bold xl:text-5xl max-w-2xl mb-2 md:mb-4"><span className="text-curious-blue">Smart </span> Manufacturing Automation </p>
      <p className=" text-center md:text-lg lg:text-xl font-sora max-w-2xl">
      Achieve next-level production speed and precision with RoshAi’s smart automation technologies      </p>
    </motion.div>
  );
};

const ExampleContent = () => (
  <div className="flex flex-col md:flex-row gap-8 py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 font-sora">
    <div className="flex-1">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold line"><span className="text-curious-blue">Enabling</span> Intelligent, <span className="text-curious-blue">Scalable</span>, and Safer Production Lines </h1>
    </div>
    <div className="flex flex-col gap-8 flex-1 md:text-lg lg:text-xl">
        <p>
        RoshAi is revolutionizing automotive manufacturing with AI-driven automation systems built for quality assurance, logistics, and in-line validation. Our solutions are retrofittable and seamlessly integrate into existing production setups. The Robotic Snapfit Autonomous Framework handles Post-Delivery Inspections using advanced sensors, completing tests in under a minute with GPT-enabled intelligence. Fleet autonomy solutions offer scalable logistics, enabling one operator to manage up to 50 vehicles. We support ADAS deployment with AI-powered tools for lane-keeping, collision avoidance, and auto-braking. These technologies simplify validation and testing for OEMs, cutting time and costs. RoshAi&apos;s systems boost speed and safety across manufacturing lines. With our smart factory tools, industries can confidently embrace the future of automotive production.        
        </p>
        <motion.a href="mailto:sales@rosh.ai" whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="rounded-lg flex justify-center items-center gap-2 bg-[#0079CC] px-6 py-3 text-lg text-white w-full md:w-fit group">
            Contact us <ArrowUp className="inline transition-transform duration-300 group-hover:rotate-45" />
        </motion.a>
    </div>
    
  </div>
);
export default ManufacturingSection;