"use client"
import Image from "next/image"
export default function FeatureCard({ ...props }) {
    return (
        <div className={`flex flex-col min-[1620px]:min-w-lg xl:w-md lg:w-xs min-[864px]:w-2xs min-[728px]:w-64 sm:w-56 w-full  gap-3 items-start ${props.className}`}>
            <Image className="rounded-xl" loading="lazy" src={props.image} width={500} height={500} alt="product image" />
            <div className="flex flex-col gap-1">
                <h3 className="lg:text-2xl text-base font-bold">{props.title}</h3>
                <p className="text-sm md:text-lg">{props.description}</p>
            </div>
        </div>
    )
} 