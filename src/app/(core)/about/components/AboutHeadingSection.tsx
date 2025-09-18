import Image from "next/image"
export default function AboutHeadingSection() {
    return (
       <section className="font-sora flex relative items-center">
        <div className="h-screen flex w-full">
            <Image 
                src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/vehicle-background.webp" 
                width={3000} 
                height={1848} 
                className="object-cover w-full h-full" 
                alt="about us"
                priority={true}
            />
            <div className="bg-gradient-to-b from-white/30 to-custom-black/0 w-full h-[100%] bottom-0 absolute"></div>
            <div className="bg-gradient-to-t from-custom-black to-custom-black/10 w-full h-[100%] bottom-0 absolute"></div>
        </div>
            <div className="flex md:max-w-3xl gap-4 flex-col absolute text-white px-5 md:px-9 lg:px-16">
                <h1 className="font-bold text-left text-3xl lg:text-5xl drop-shadow-2xl drop-shadow-black"><span className="text-curious-blue">Technologies</span> For Driverless Future</h1>
                <p className="text-left md:text-lg lg:text-xl drop-shadow-2xl drop-shadow-black">At RoshAi, we are dedicated to revolutionizing mobility with cutting-edge autonomous driving technology that prioritizes safety, innovation, and sustainability. Our mission is to create smarter, accident-free transportation solutions powered by advanced AI, ensuring a safer, more efficient driving experience for all.</p>
            </div>
       </section> 
    )

}