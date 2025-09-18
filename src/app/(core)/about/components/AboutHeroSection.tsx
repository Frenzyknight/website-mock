"use client"
import Image from "next/image"
import {useRef} from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import Reveal from "../../../../components/ui/reveal";
gsap.registerPlugin(useGSAP,ScrollTrigger,ScrollToPlugin);

export default function AboutHeroSection() {
    const ref = useRef<HTMLDivElement>(null)
    const ref2 = useRef<HTMLDivElement>(null)
    const image1Ref = useRef<HTMLImageElement>(null)
    const image2Ref = useRef<HTMLImageElement>(null)
    const content1Ref = useRef<HTMLDivElement>(null)
    const content2Ref = useRef<HTMLDivElement>(null)
    useGSAP(
        () => {
        // Create a timeline for better control
        const tl = gsap.timeline({
            scrollTrigger: {
            trigger: ".blue-section", // target the container
            start: "top top",
            end: "+=100%", // end after scrolling 100% of the container's height
            scrub: 2,
            pin: true, // pin the container
            }
        });
        gsap.set(content2Ref.current, {
            opacity: 0,
            position: "absolute"
        });

        // Set initial state
        gsap.set(image2Ref.current, {
            opacity: 0,
            position: "absolute"
        });

        // Add the container animation to the timeline
        tl.to(ref.current, {
            x: "100%",
        })
        tl.to(ref2.current, {
            x: "-100%",
        }, 0)
        // Add content transition to the timeline

        tl.to(content1Ref.current, {
            opacity: 0,
        }, 0) // Start at the same time as the container animation
        tl.to(content2Ref.current, {
            opacity: 1,
        }, 0) // Start at the same time as the container animation
        // Add image transition to the timeline
        tl.to(image1Ref.current, {
            opacity: 0,
        }, 0) // Start at the same time as the container animation
        
        tl.to(image2Ref.current, {
            opacity: 1,
        }, 0) // Start at the same time as the container animation
        }, []);
    return (
        <section className="h-screen hidden md:flex flex-col md:flex-row blue-section font-sora bg-custom-black text-white"> {/* added class name */}
            <div ref={ref} className="flex flex-1 justify-center items-center relative z-1" > {/* added relative positioning */}
                <Image ref={image1Ref} src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/roshy.webp" loading="lazy" width={800} height={800} alt="mason" className="object-cover w-80 lg:w-120 xl:w-160 rounded-2xl" />
                <Image ref={image2Ref} src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/rajaram.webp" loading="lazy" width={800} height={800} alt="mason" className="object-cover w-80 lg:w-120 xl:w-160 rounded-2xl" /> {/* removed hidden class */}
            </div>
            <div ref={ref2} className="flex flex-1 relative z-0">
                <div ref={content1Ref} className="flex flex-col justify-center pr-5 md:pr-9 lg:pr-16">
                    <Reveal>
                    <h1 className="font-bold text-3xl lg:text-4xl xl:text-5xl">Dr.<span className="text-curious-blue">Roshy</span> John</h1>
                    </Reveal>
                    <Reveal>
                    <p className="font-medium text-lg lg:text-2xl mt-1 text-gray-400">Founder & CEO</p>
                    </Reveal>
                    <Reveal>
                    <p className="md:text-lg lg:text-xl mt-5">Dr. Roshy John, a pioneer in autonomous mobility, has over 20 years of experience in Robotics and AI, leading groundbreaking innovations in driverless technology. Recognized by NASSCOM as “The Man who Kickstarted India's Driverless Car Revolution,” Dr. Roshy holds 40+ international patents pending and has a proven track record of delivering multi-million-dollar AI automation deals, playing a pivotal role in shaping the future of smart mobility. As the former Global Head of Robotics at TCS, he developed AI platforms across industries, enabling large-scale adoption of intelligent automation. Passionate about fostering innovation, Dr. Roshy envisions empowering the next generation to transform India into a global leader in advanced technology.
                    </p>
                    </Reveal>
                </div>
                <div ref={content2Ref} className="flex flex-col justify-center pl-5 md:pl-9 lg:pl-16 top-0 bottom-0">
                    <h1 className="font-bold text-3xl lg:text-4xl xl:text-5xl"><span className="text-curious-blue">Rajaram</span> Moorthy</h1>
                    <p className="font-medium text-lg lg:text-2xl mt-1 text-gray-400">Co-Founder & CTO</p>
                    <p className="md:text-lg lg:text-xl mt-5">Rajaram Moorthy, a visionary leader in autonomous mobility, has 19+ years of experience in Robotics and AI, driving innovation in driverless technology. With 3 international patents in Autonomous Vehicles, AI, and Robotics, he has played a key role in advancing smart mobility solutions. As a former Chief Architect and Director of AI & Robotics, he has worked with 100+ global customers, shaping autonomous vehicle subsystems and AI-driven advancements. Passionate about next-gen technology, he is committed to pushing the boundaries of autonomous mobility and intelligent automation.</p>
                </div>
            </div>
            
        </section>
    )

}