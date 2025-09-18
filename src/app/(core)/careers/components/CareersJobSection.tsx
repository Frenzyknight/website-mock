"use client"
import React, { useEffect } from "react";
import Lanyard from "../../../../components/ui/lanyard";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {ScrollArea} from "@/components/ui/scroll-area"; 
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
  } from "@/components/ui/select"
  import { IconSearch } from "@tabler/icons-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Reveal from "@/components/ui/reveal";
gsap.registerPlugin(ScrollTrigger, useGSAP);

type Job = {
    id: string;
    title: string;
    department: string;
    description: string;
    location: string;
    link: string;
    createdAt: string;
}

export default function CareersJobSection() {
    const [jobs, setJobs] = React.useState<Job[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [error, setError] = React.useState<string | null>(null);
    const [selectedType, setSelectedType] = React.useState<string>("all");
    const [selectedLocation, setSelectedLocation] = React.useState<string>("all");
    const [filteredJobs, setFilteredJobs] = React.useState<Job[]>([]);
    const lanyardRef = React.useRef<HTMLDivElement>(null);
    const sectionRef = React.useRef<HTMLDivElement>(null);
    
    useEffect(() => {
        const fetchJobs = async () => {
            try {
                const response = await fetch('/api/jobs', {
                    cache: "no-store",
                    next: { tags: ['jobs'] }
                });
                
                if (!response.ok) {
                    throw new Error('Failed to fetch jobs');
                }
                
                const data = await response.json();
                setJobs(data);
                setFilteredJobs(data);
                setLoading(false);
            } catch (err) {
                console.error('Error fetching jobs:', err);
                setError('Failed to load jobs. Please try again later.');
                setLoading(false);
            }
        };
        
        fetchJobs();
    }, []);
    
    const handleSearch = () => {
        let result = jobs;
        if (selectedType !== "all") {
            result = result.filter(job => job.department === selectedType);
        }
        if (selectedLocation !== "all") {
            result = result.filter(job => job.location === selectedLocation);
        }
        setFilteredJobs(result);
    };
    
    useGSAP(
        () => {
            gsap.to (
                lanyardRef.current,
                {
                    display: "flex",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top 99%",
                    }
                }
            )
        }
    )

    return (
       <motion.section id="job-section" initial={{opacity: 0}} whileInView={{opacity: 1}} ref={sectionRef} className="font-sora px-5 md:px-9 lg:px-16 flex flex-col-reverse md:flex-row md:gap-16 min-h-screen job-section"> 
            <div className="flex-1 flex flex-col gap-4 md:gap-6 md:max-w-sm min-[932px]:max-w-md xl:max-w-full md:py-16 lg:py-20 xl:py-24 -mt-32 md:-mt-0">
                <Reveal>
                <h1 className="font-bold max-w-xs md:max-w-full text-3xl md:text-4xl lg:text-5xl"><span className="text-curious-blue">Explore</span> Open Positions! 
                </h1>
                </Reveal>
                <Reveal>
                <p className="md:text-lg lg:text-xl">We're always on the lookout for passionate, driven individuals who want to make an impact. Whether you're just starting your career or looking to take the next big step, we offer a variety of roles across multiple teams and disciplines. Explore our current openings to find the perfect fit for your skills, interests, and career goals. Join a workplace that values innovation, collaboration, and personal growth.</p>
                </Reveal>
                <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-4 gap-4 mt-8">
                        <Select value={selectedType} onValueChange={setSelectedType}>
                            <SelectTrigger className="w-full border-2 border-custom-black/40 py-6">
                                <SelectValue placeholder="Job Type" />
                            </SelectTrigger>
                            <SelectContent className="font-sora border-2 border-custom-black/40">
                                <SelectItem value="all">All</SelectItem>
                                {Array.from(new Set(jobs.map(job => job.department))).map((type, index) => (
                                    <SelectItem 
                                        key={index} 
                                        value={type}
                                    >
                                        {type}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                            <SelectTrigger className="w-full border-2 border-custom-black/40 py-6">
                                <SelectValue placeholder="Job Location" />
                            </SelectTrigger>
                            <SelectContent className="font-sora border-2 border-custom-black/40">
                                <SelectItem value="all">All</SelectItem>
                                {Array.from(new Set(jobs.map(job => job.location))).map((loc, index) => (
                                    <SelectItem key={index} value={loc}>
                                        {loc}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <motion.button
                            whileHover={{scale: 1.05}}
                            whileTap={{scale: 0.95}}
                            onClick={handleSearch}
                            className="bg-curious-blue justify-center text-white rounded-md h-13 flex items-center gap-2" 
                        >
                            Search<IconSearch height={20} width={20} />
                        </motion.button>
                    </div>
                <div className={`flex flex-col
                     mb-16 md:mb-0 gap-12 ${filteredJobs.length >= 4 ? "h-[80vh]" : "h-fit"}`}>
                    
                    <div className="flex h-full">
                    <ScrollArea className="h-full w-full">
                        {loading ? (
                            <div className="flex flex-col py-12 mb-6 px-3 border-2 rounded-2xl border-custom-black/40 items-center justify-center w-full">
                                <h4 className="text-lg font-medium">Loading jobs...</h4>
                            </div>
                        ) : error ? (
                            <div className="flex flex-col py-12 mb-6 px-3 border-2 rounded-2xl border-custom-black/40 items-center justify-center w-full">
                                <h4 className="text-lg font-medium text-red-500">{error}</h4>
                            </div>
                        ) : filteredJobs.length === 0 ? (
                            <div className="flex flex-col py-12 mb-6 px-3 border-2 rounded-2xl border-custom-black/40 items-center justify-center w-full">
                                <h4 className="text-lg font-medium">No jobs found</h4>
                                <p className="mt-4 text-gray-500">Try adjusting your filters to see available positions.</p>
                            </div>
                        ) : (
                            filteredJobs.map((job, index) => (
                                <div key={job.id} className="flex flex-col py-8 mb-6 px-3 border-2 rounded-2xl border-custom-black/40">
                                    <div className="flex justify-between items-center">
                                        <div className="flex-col flex">
                                            <h4 className="text-lg font-bold">{job.title}</h4>
                                            <p className="text-gray-500">{job.department} • {job.location}</p>
                                        </div>
                                        <motion.div whileHover={{scale: 1.05, fontWeight:600}} whileTap={{scale: 0.95}}>
                                            <Link target="_blank" href={job.link} className="text-curious-blue">Apply Now</Link>
                                        </motion.div>
                                    </div>
                                    <p className="mt-4">{job.description}</p>
                                </div>
                            ))
                        )}
                    </ScrollArea>
                    </div>
                </div>
            </div>
        <div ref={lanyardRef} className="flex-1 min-w-2xs hidden h-[40vh]">
            <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]} />
        </div>
       </motion.section>
    )
}
