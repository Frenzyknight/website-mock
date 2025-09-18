"use client";
import { motion } from "framer-motion";

export default function CareersCTASection() {

  return (
    <section className="bg-custom-black py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 xl:py-28">
      <div className="flex items-center justify-center font-sora">
            <div className="flex flex-col gap-8 text-center text-white max-w-3xl">
                <h2 className="font-bold text-4xl md:text-5xl"><span className="text-curious-blue">Join</span> Our Innovative Team
                </h2>
                <p className="text-base md:text-lg">
                Ready to shape the future of transportation? Apply today or reach out for more details.
                </p>
                <motion.button whileHover={{scale: 1.05}} whileTap={{scale: 0.95}} className="text-white font-medium w-fit self-center px-4 py-3 rounded-lg bg-curious-blue">Apply Now</motion.button>
            </div>
      </div>
    </section>
  );
}