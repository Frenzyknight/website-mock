"use client"
import NewsEventCard from "./NewsEventCard"
import { useState, useEffect } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import Reveal from "../../../../components/ui/reveal"
import { motion } from "framer-motion"

type Event = {
    id: string;
    title: string;
    description: string;
    location: string;
    date: string;
    imgLink: string;
    link: string;
    createdAt: string;
}

export default function NewsEventsSection() {
    const [data, setData] = useState<Event[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [viewAll, setViewAll] = useState(true)
    const [upcoming, setUpcoming] = useState(false)
    const [past, setPast] = useState(false)
    
    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const response = await fetch('/api/events')
                if (!response.ok) {
                    throw new Error('Failed to fetch events')
                }
                const eventsData = await response.json()
                setData(eventsData)
                setLoading(false)
            } catch (err) {
                console.error('Error fetching events:', err)
                setError('Failed to load events. Please try again later.')
                setLoading(false)
            }
        }
        
        fetchEvents()
    }, [])
    
    const handleClick = (type: string) => {
        setViewAll(type === 'viewAll');
        setUpcoming(type === 'upcoming');
        setPast(type === 'past');
    };
    
    const filterEvents = () => {
        const currentDate = new Date();
        if (upcoming) {
            return data.filter(event => new Date(event.date) >= currentDate); 
        } else if (past) {
            return data.filter(event => new Date(event.date) < currentDate); 
        } else {
            return data;
        }
    }

    return (
        <motion.section initial={{opacity: 0}} whileInView={{opacity: 1}} className={`font-sora flex flex-col items-center gap-12 py-12 px-5 md:py-16 md:px-9 lg:py-20 lg:px-16 ${filterEvents().length > 0 ? 'h-screen' : 'max-h-screen'}`}>
            <div className="flex flex-col max-w-2xl gap-8 items-center text-center">
                <Reveal>
                <h1 className="font-bold text-3xl md:text-4xl lg:text-5xl"><span className="text-curious-blue">Moments</span> with Rosh<span className="text-curious-blue">Ai</span></h1>
                </Reveal>
                <Reveal>
                <p className="md:text-lg lg:text-xl">Join us for engaging discussions on the future of autonomous vehicles and AI technology, exploring innovations, perspectives, and ethical considerations.</p>
                </Reveal>
            </div>
            <div className="flex md:gap-6 text-sm md:text-base text-center">
                <div className={`px-2 md:px-4 py-2 rounded-4xl cursor-pointer ${viewAll ? 'bg-curious-blue/20' : ''}`} onClick={() => handleClick('viewAll')}>
                    <p className={viewAll ? 'text-curious-blue font-medium' : 'font-medium'}>View All</p>
                </div>
                <div className={`px-2 md:px-4 py-2 rounded-4xl cursor-pointer ${upcoming ? 'bg-curious-blue/20' : ''}`} onClick={() => handleClick('upcoming')}>
                    <p className={upcoming ? 'text-curious-blue font-medium' : 'font-medium'}>Upcoming Events</p>
                </div>
                <div className={`px-2 md:px-4 py-2 rounded-4xl cursor-pointer ${past ? 'bg-curious-blue/20' : ''}`} onClick={() => handleClick('past')}>
                    <p className={past ? 'text-curious-blue font-medium' : 'font-medium'}>Past Events</p>
                </div>
            </div>
            <div className="flex flex-col gap-6 w-full overflow-hidden">
                {loading ? (
                    <div className="text-center text-gray-500">
                        Loading events...
                    </div>
                ) : error ? (
                    <div className="text-center text-red-500">
                        {error}
                    </div>
                ) : filterEvents().length > 0 ? (
                    <ScrollArea className="h-full">
                        {filterEvents().map((item) => (
                            <NewsEventCard 
                                key={item.id} 
                                title={item.title} 
                                date={item.date} 
                                location={item.location} 
                                description={item.description} 
                                image={item.imgLink} 
                                link={item.link} 
                            />
                        ))}
                    </ScrollArea>
                ) : (
                    <div className="text-center text-gray-500">
                        No events found
                    </div>
                )}
            </div>
        </motion.section>
    )
}