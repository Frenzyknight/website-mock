import { motion } from "framer-motion"
import Image from "next/image"
export default function NewsEventCard(props:{title:string,date:string,location:string,description:string,image:string,link:string}) {
    return (
        <div className="md:flex-row flex flex-col gap-6 md:gap-12 pb-8">
            <div className="flex flex-1/4 justify-end">
                <Image src={props.image} alt="work-1" width={300} height={200} loading="lazy" className="object-cover w-full rounded-xl" />
            </div>
            <div className="flex flex-col gap-4 flex-2/4 justify-center">
                <div className="flex flex-col gap-1">
                    <h1 className="font-bold text-xl md:text-2xl">{props.title}</h1>
                    <p className="text-gray-500 text-sm md:text-base">{props.date}  •  {props.location}</p>
                </div>
                <p className="text-sm md:text-base lg:text-lg">{props.description}</p>
            </div>
            <div className="flex-1/4 items-center justify-start flex ">
                <motion.a href={props.link} whileHover={{scale:1.05}} target="_blank" whileTap={{scale:0.95}} className="bg-curious-blue text-sm md:text-base cursor-pointer text-white px-4 py-2 h-fit rounded-4xl">Learn More</motion.a>
            </div>
        </div>
    )

}