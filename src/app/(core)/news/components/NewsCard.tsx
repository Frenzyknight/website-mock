"use client"
import Image from "next/image"
import { motion } from "motion/react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
export default function NewsCard({ ...props }) {
    return (
        <motion.div className="flex flex-col gap-8 items-center">
            <div className="flex w-full h-80 md:h-100">
            <Image className="rounded-xl object-cover h-full w-full" src={props.image} width={2480} height={3508} loading="lazy" alt="product image" sizes="100vw"/>
            </div>
            <div className="flex flex-col gap-3 flex-1">
                <p className="text-gray-400 md:text-lg">{props.type}</p>
                <h3 className="text-xl md:text-2xl font-bold">{props.title}</h3>
                <p className="text-sm md:text-lg">{props.description}</p>
                <Link className="text-curious-blue md:text-lg flex gap-1 font-medium group" target="_blank" href={props.link}>Read More<motion.div className="transition-transform duration-200 group-hover:-rotate-45"><ArrowRight/></motion.div></Link>
            </div>
        </motion.div>
    )
} 