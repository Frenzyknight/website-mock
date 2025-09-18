"use client"
import Image from "next/image"
import Reveal from "../../../../components/ui/reveal"
export default function NewsMasonrySection() {
    return (
        <Reveal>
        <section className="font-sora flex flex-col gap-12 py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 items-center">
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-center font-bold">In the <span className="text-curious-blue">News</span></h2>
            <div className="w-full">
                <Image src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/collage.webp" loading="lazy" width={9522} height={6103} alt="news" className="w-full h-full rounded-xl object-cover"/>
            </div>
        </section>
        </Reveal>
    )

}