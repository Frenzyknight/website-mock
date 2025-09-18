"use client"
import {IconBrain, IconZoomScan, IconShieldCode, IconCloudLock} from "@tabler/icons-react"
import Reveal from "../../../../components/ui/reveal";
import {motion} from "framer-motion";
export default function AboutSafetySection() {
    const  safeteyItems = [
        { id: 1, icon: <IconBrain className="text-curious-blue w-8 h-8 md:w-[50px] md:h-[50px]" stroke={1.5}/>, title: "AI-Driven Precision", description: "Eliminates human errors like distraction and fatigue. AI ensures precise navigation and rule adherence. Continuously learns and adapts to real-world driving conditions for enhanced decision-making." },
        { id: 2, icon: <IconZoomScan className="text-curious-blue w-8 h-8 md:w-[50px] md:h-[50px]" stroke={1.5}/>, title: "Advanced Sensors & Monitoring", description: "LiDAR, radar, and 360° cameras detect hazards faster than human reflexes, reducing collision risks. Multi-sensor fusion technology provides real-time situational awareness in complex environments." },
        { id: 3, icon: <IconShieldCode className="text-curious-blue w-7 h-7 md:w-[40px] md:h-[40px]" stroke={1.8}/>, title: "Fail-Safe Mechanisms", description: "Real-time diagnostics, emergency braking, and automatic interventions enhance reliability in any condition. Redundant control systems ensure continuous operation even in the event of a component failure." },
        { id: 4, icon: <IconCloudLock className="text-curious-blue w-8 h-8 md:w-[50px] md:h-[50px]" stroke={1.5}/>, title: "Cybersecurity Protection", description: "Strong defenses prevent external threats, ensuring secure and uninterrupted operation. End-to-end encryption and continuous monitoring safeguard data integrity and vehicle communication." },
      ];
    
    return (
        <section className="font-sora flex flex-col lg:flex-row justify-center items-center gap-12 py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 xl:py-28">
            <div className="flex flex-col gap-4 lg:flex-1">
                <Reveal>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">Our <span className="text-curious-blue">Commitment</span> to safety in Innovation</h2>
                </Reveal>
                <Reveal>
                <p className="md:text-lg lg:text-xl">At Rosh.Ai, safety is our top priority. Every innovation is built with the utmost care to ensure the well-being of our users.At Rosh.Ai, safety is our top priority. Every innovation is built with the utmost care to ensure the well-being of our users.</p>
                </Reveal>
            </div>
            <motion.div initial={{opacity: 0}} whileInView={{opacity: 1}} className="grid h-full grid-cols-1 md:grid-cols-2 gap-6 lg:flex-1">
                {safeteyItems.map((item) => 
                    <div key={item.id} className="flex flex-col justify-center h-full gap-2 md:gap-3 border-2 border-custom-black/40 p-4 md:p-5 rounded-xl">
                        {item.icon}
                        <h3 className="font-bold text-lg md:text-xl">{item.title}</h3>
                        <p className="text-sm md:text-base">{item.description}</p>
                    </div>
                )}
            </motion.div>
        </section>  
    )

}