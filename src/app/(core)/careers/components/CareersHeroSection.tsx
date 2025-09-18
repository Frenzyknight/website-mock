import Image from "next/image"
export default function CareersHeroSection() {
    return (
        <section className="flex flex-col md:min-h-screen">
            <div className="flex h-[76vh] relative">
                <Image src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/career-background.webp" priority={true} width={3000} height={1848} className="object-cover min-h-full" alt="about us"/>
                <div className="bg-gradient-to-t from-white/100 to-black/0 w-full h-[32%] bottom-0 absolute"></div>
                <div className="bg-gradient-to-b from-white/20 to-white/20 w-full h-[100%] bottom-0 absolute"></div>
            </div>
            <div className="flex flex-col items-center flex-1 md:flex-row gap-6 md:gap-16 font-sora py-12 px-5 md:px-9 lg:px-16">
                 <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl flex-1"><span className="text-curious-blue">Shape</span> the Future of <span className="text-curious-blue">Mobility</span> with Rosh<span className="text-curious-blue">Ai</span></h1>
                <div className="flex flex-col gap-6 flex-1 items-start">
                    <p className="text-base md:text-lg lg:text-xl">At RoshAi, we foster a culture of innovation and teamwork, empowering our people to lead the evolution of autonomous vehicle technology. Every role is essential in our mission to revolutionize mobility through automation and intelligent solutions.</p>
                </div>
            </div>
       </section> 
    )
}