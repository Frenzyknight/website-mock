"use client"
import CountUp from "../../../../components/ui/counter-text";
import Reveal from "../../../../components/ui/reveal";
import { motion } from "framer-motion";
export default function AboutStatsSection() {
    return (
       <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}} className="font-sora flex flex-col md:flex-row gap-12 py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 xl:py-28 relative bg-custom-black text-white">
        <div className="flex flex-col gap-8 flex-1 z-10">
            <Reveal>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
            <span className="text-curious-blue">Leading</span> the Way in <span className="text-curious-blue">Autonomous</span> Mobility
            </h2>
            </Reveal>
            <Reveal>
            <p className="md:text-lg lg:text-xl">
            At RoshAi, we are committed to transforming transportation with cutting-edge AI and advanced safety protocols.
            Our autonomous solutions ensure safer, smarter, and more efficient mobility for industries worldwide.            
            </p>
            </Reveal>
        </div>
        <div className="grid grid-cols-2 gap-y-8 gap-x-0 xl:gap-x-8 flex-1 z-10">
            <div className="flex flex-col border-l-4 border-curious-blue justify-center gap-4 px-4">
                <h4 className="text-3xl md:text-4xl xl:text-5xl font-semibold"><CountUp from={0} direction="up" duration={1} to={500}/>+</h4>
                <p className="font-medium">
                Demos Given to <br/> the Public
                </p>
            </div>
            <div className="flex flex-col border-l-4 border-curious-blue justify-center gap-4 px-4">
                <h4 className="text-3xl md:text-4xl xl:text-5xl font-semibold"><CountUp from={0} direction="up" duration={1} to={100000}/>+</h4>
                <p className="font-medium">
                Safe Autonomous <br/> Kilometers.
                </p>
            </div>
            <div className="flex flex-col border-l-4 border-curious-blue justify-center gap-4 px-4">
                <h4 className="text-3xl md:text-4xl xl:text-5xl font-semibold"><CountUp from={0} direction="up" duration={1} to={10}/>+</h4>
                <p className="font-medium">
                Innovative Prototypes <br/> Developed.
                </p>
            </div>
            <div className="flex flex-col border-l-4 border-curious-blue justify-center gap-4 px-4">
                <h4 className="text-3xl md:text-4xl xl:text-5xl font-semibold"><CountUp from={0} direction="up" duration={1} to={98}/>%</h4>
                <p className="font-medium">
                Customer Satisfaction <br/> Rate
                </p>
            </div>
            

        </div>
       </motion.section> 
    )

}