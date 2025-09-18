import Image from "next/image"
import { motion } from "motion/react"

export default function FeatureCard({ ...props }) {
    return (
        <motion.div className="flex flex-col gap-8 items-center" whileHover={{scale: 1.1}}>
            <div className="flex lg:h-80 xl:h-100">
                <Image className="w-full h-full rounded-xl object-cover" src={props.img} width={7360} height={4912} alt="product image" loading="lazy"/>
            </div>
            <div className="flex flex-col gap-3">
                <h3 className="text-xl md:text-2xl font-bold">{props.title}</h3>
                <p className="text-sm md:text-base lg:text-lg">{props.description}</p>
            </div>
        </motion.div>
    )
} 