"use client"
import Image from "next/image";
import { motion } from "motion/react"
import { IconBrandLinkedin, IconBrandInstagram, IconMail, IconPhoneCall  } from '@tabler/icons-react';
import { customToast } from "./custom-toast";
import Link from "next/link";
export default function Footer() {
    return (
        <footer className="font-sora pt-8 sm:pt-12 px-5 md:px-9 lg:px-16 text-center bg-custom-black text-white">
            <div className='flex flex-col gap-6 sm:gap-8 md:flex-col lg:flex-row justify-between pb-8 sm:pb-12 items-center'>
                <Link href="/">
                    <Image src="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/roshai-logo-white.webp" loading="lazy" alt="Rosh Ai company logo" width={480} height={148} className="w-32"/>
                </Link>
                <div className=" flex gap-3 sm:gap-4 text-sm sm:text-base font-medium">
                    <motion.a href="/" whileHover={{scale:1.1}}>Home</motion.a>
                    <motion.a href="/solutions/automotive" whileHover={{scale:1.1}}>Our Solutions</motion.a>   
                    <motion.a href="/about" whileHover={{scale:1.1}}>About Us</motion.a>
                    <motion.a href="/careers" whileHover={{scale:1.1}}>Careers</motion.a>
                    <motion.a href="/news" whileHover={{scale:1.1}}>News</motion.a>
                </div>
            <div className='flex gap-4 items-center'>
                <motion.a aria-label="Go to RoshAi's Linkdin" target="_blank" href="https://www.linkedin.com/company/roshartificialintelligence/posts/?feedView=all" whileHover={{scale:1.1}}><IconBrandLinkedin width={32} height={32} stroke={1.25} className='cursor-pointer'/></motion.a>
                <motion.a aria-label="Go to RoshAi's Instagram" target="_blank" href="https://www.instagram.com/rosh.artificial.intelligence/?hl=en" whileHover={{scale:1.1}}><IconBrandInstagram width={32} height={32} stroke={1.25} className='cursor-pointer'/></motion.a>
                <motion.a aria-label="Mail to RoshAi's sales team" href="mailto:sales@rosh.ai" whileHover={{scale:1.1}}><IconMail width={32} height={32} stroke={1.25} className='cursor-pointer'/></motion.a>
            </div>
            </div>
            <hr/>
            <p className="py-8 sm:py-12 text-sm sm:text-base">Copyright © 2025 RoshAi - All rights reserved</p>
            

        </footer>
    )
}
