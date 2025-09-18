import Image from "next/image"
export default function NewsHeaderSection() {
    return (
       <section className="font-sora flex relative items-center justify-center">
        <div className="flex h-[76vh]">
            <Image src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/background.webp" priority={true} width={3000} height={1848} className="object-cover min-h-full" alt="about us"/>
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-t from-custom-black to-custom-black/30"/>
            <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-b from-white/30 to-custom-black/0"/>

        </div>
            <div className="flex text-center max-w-3xl gap-4 flex-col absolute text-white px-5 md:px-9 lg:px-16">
                <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl"><span className="text-curious-blue">Innovation</span> Meets <span className="text-curious-blue">Impact</span>: Rosh<span className="text-curious-blue">Ai</span> Stories & Events</h1>
                <p className="md:text-lg lg:text-xl">Catch up on what&apos;s new as we accelerate the future of intelligent transportation and automation.</p>
            </div>
       </section> 
    )

}