import TimelineCard from "@/components/ui/TimelineCard"
import Image from "next/image"
import Reveal from "../../../../components/ui/reveal"
import {motion} from "framer-motion"
export default function TimelineSection() {
    return (
        <section className="font-sora pb-100 min-[525px]:pb-120 md:pb-100 xl:pb-120 pt-12 px-5 md:pt-16 md:px-9 lg:pt-20 lg:px-16">
          {/* Timeline Section div */}
          <div className=" max-w-8xl flex flex-col items-center w-full">
            <div className="max-w-xl text-center gap-6 flex flex-col">
              <Reveal>
              <h2 className=' font-bold text-3xl md:text-4xl lg:text-5xl '>
              From  <span className="text-curious-blue">Concept</span> to <span className="text-curious-blue">Reality</span> the Milestones That Define  <span className="text-curious-blue">Us</span>
              </h2>
              </Reveal>
              <Reveal>
              <p className="md:text-lg lg:text-xl">RoshAi offers cutting-edge AI solutions that enhance operational efficiency. Our autonomous technology empowers businesses to innovate and thrive.
              </p>
              </Reveal>
              <p className="font-semibold text-sm md:text-lg lg:text-xl">Scroll through our <span className="text-curious-blue">journey below !</span></p>
            </div>
            <div className="sticky self-start sm:self-center top-60 sm:mt-6 z-20 ">
              <Image src ="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/ertiga-top.webp" className="-ml-[96px] sm:-ml-0 w-4xs sm:w-3xs md:w-fit" width={300} height={300} alt="ertiga"/>
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
                <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute left-1/2 px-6 sm:pl-7 md:pl-12 xl:pl-16 lg:text-2xl md:text-xl text-base">
                2010
              </time>
              <TimelineCard
                  className="sm:absolute sm:right-0 pb-5"
                  title="Simulation"
                  description="Enabled the SIL & HIL For Autonomy Realization - Created Life Size Simulation with sensors and tested it on simulated virtual roads to test the feasibility."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-1.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
              <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute text-right right-1/2 px-6 sm:pr-7 md:pr-12 xl:pr-16 lg:text-2xl md:text-xl text-base">
                2012
              </time>
              <TimelineCard
                  className="sm:absolute sm:left-0 pb-5"
                  title="Early Prototype Series 1"
                  description="Introduced Drive-by-wire AutoDrive - The first Prototype was created out of a Manual Transmission TATA NANO by integrating the alpha version drive-by-wire control system over RTOS."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-2.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
                <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute left-1/2 px-6 sm:pl-7 md:pl-12 xl:pl-16 lg:text-2xl md:text-xl text-base">
                2015
              </time>
              <TimelineCard
                  className="sm:absolute sm:right-0 pb-5"
                  title="Early Prototype Series 2"
                  description="The second series prototype built over a second generation TATA Nano with Automated Manual Transmission (AMT) and Power Assisted Steering (PAS)."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-11.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
              <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute text-right right-1/2 px-6 sm:pr-7 md:pr-12 xl:pr-16 lg:text-2xl md:text-xl text-base">
                2016
              </time>
              <TimelineCard
                  className="sm:absolute sm:left-0 pb-5"
                  title="Vehicle On Demand (Uberisation Interface)"
                  description="Enabled Sensor Fusion with AutoOS - Created a full computer interface to get vehicle on demand. This formed the foundation of enterprise software for driverless systems."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-7.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
                <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute left-1/2 px-6 sm:pl-7 md:pl-12 xl:pl-16 lg:text-2xl md:text-xl text-base">
                2018
              </time>
              <TimelineCard
                  className="sm:absolute sm:right-0 pb-5"
                  title="First Public Demonstration"
                  description="Live Demonstration of L3 Autonomous Capability at Kerala Police Cyber Security Conference 2018 with the more secured and reliable drive-by-wire AutoDrive version."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-3.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
              <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute text-right right-1/2 px-6 sm:pr-7 md:pr-12 xl:pr-16 lg:text-2xl md:text-xl text-base">
                2019
              </time>
              <TimelineCard
                  className="sm:absolute sm:left-0 pb-5"
                  title="BMW 3 Series Sedan Prototype"
                  description="Installed Drive-By-Wire system on standard BMW 320D Sedan, mainly to test and validate vehicle performance and dynamics on bigger cars."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-10.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
                <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute left-1/2 px-6 sm:pl-7 md:pl-12 xl:pl-16 lg:text-2xl md:text-xl text-base">
                2020
              </time>
              <TimelineCard
                  className="sm:absolute sm:right-0 pb-5"
                  title="Sensor Enabled AutoOS"
                  description="Enabled Sensor Fusion with AutoOS - Integrated Sensor Hardware mounted on a BMW 3 Series Prototype to test live and Complex ODD Sets on-road with the alpha stage AutoOS autonomy operating system."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-8.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
              <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute text-right right-1/2 px-6 sm:pr-7 md:pr-12 xl:pr-16 lg:text-2xl md:text-xl text-base">
                2021
              </time>
              <TimelineCard
                  className="sm:absolute sm:left-0 pb-5"
                  title="RoshAi Pvt. Ltd. Registered"
                  description="RoshAi Pvt. Ltd. Registered and Started Operations in Kochi and Hyderabad."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-5.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
                <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute left-1/2 px-6 sm:pl-7 md:pl-12 xl:pl-16 lg:text-2xl md:text-xl text-base">
                2022
              </time>
              <TimelineCard
                  className="sm:absolute sm:right-0 pb-5"
                  title="Cloud Hosted Autonomous Vehicle Platform"
                  description="Shared On-Demand Autonomy Platform to make a robust industry agnostic Driverless System."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-9.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
              <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute text-right right-1/2 px-6 sm:pr-7 md:pr-12 xl:pr-16 lg:text-2xl md:text-xl text-base">
                2023
              </time>
              <TimelineCard
                  className="sm:absolute sm:left-0 pb-5"
                  title="Driverless Car Fleet"
                  description="Heterogeneous Fleet of Driverless Vehicles - A fleet of cars fitted with RoshAi Drive By Wire Systems to test, evaluate, and benchmark ADAS and AV applications on different test tracks in India."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-12.webp"
                />
            </div>
            <div className="flex xl:h-68 sm:h-64 h-full justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
                <div className="mx-auto h-full bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute left-1/2 px-6 sm:pl-7 md:pl-12 xl:pl-16 lg:text-2xl md:text-xl text-base">
                2024
              </time>
              <TimelineCard
                  className="sm:absolute sm:right-0 pb-5"
                  title="Trusted OEM Partner"
                  description="Autonomous Vehicle Development Partner for Automotive OEMs - Trusted Partner for Automotive OEM for their Autonomous Vehicle Future Products."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-6.webp"
                />
            </div>
            <div className="flex h-10 justify-start sm:justify-center w-full relative">
              <div className="h-4 w-4 absolute bg-curious-blue rounded-2xl"></div>
              <div className="sm:w-auto w-5 ">
              <div className="mx-auto bg-curious-blue/40 w-1"></div>
              </div>
              <time className="font-regular sm:absolute text-right right-1/2 px-6 sm:pr-7 md:pr-12 xl:pr-16 lg:text-2xl md:text-xl text-base">
              2025
              </time>
              <TimelineCard
                  className="sm:absolute sm:left-0 pb-5"
                  title="Fleet Autonomy Testing at Various Events"
                  description="Fleet autonomy showcased at industry events with live demos, highlighting real-time coordination, precision, and safety."
                  image="https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/timeline-4.webp"
                />
            </div>
          </div>
        </section>
    )

}
