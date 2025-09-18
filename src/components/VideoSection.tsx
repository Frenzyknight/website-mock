"use client"
import React from 'react'
function VideoSection() {
  const containerRef = React.useRef(null)
  return (
    <section id='video_section' className='relative font-sora' ref={containerRef}>
        <div className='text-white flex flex-col justify-center items-center absolute top-0 left-0 w-full h-full text-center bg-gradient-to-t from-custom-black to-white/20 z-10 px-4'>
        <div className='flex items-center flex-col gap-4'>
            <h1 className='font-bold text-4xl md:text-5xl xl:text-6xl md:max-w-4xl'><span className='text-curious-blue'>Autonomy.<br/>
            </span> At Scale.<br/> For <span className='text-curious-blue'>Everyone</span> </h1> 
            <p className='sm:max-w-2xl md:max-w-2xl lg:max-w-3xl text-lg lg:text-2xl' id='video-heading'
            >
               Redefining mobility with cutting-edge autonomous technology for a better tomorrow. 
            </p>
          </div>
            
            {/* <p className='pt-4 max-w-sm text-base md:text-lg md:pt-5 md:max-w-2xl lg:text-xl lg:pt-6 lg:max-w-3xl' id='video-content'>
            At Rosh.Ai, we harness cutting-edge AI technology to transform the way businesses operate.
            Our self-driving vehicles and innovative solutions are designed to enhance efficiency and safety
            in logistics and transportation.
            </p> */}
        </div>
        <video src='https://pub-89c71be2d1fb4e5988b265a5dcd75b02.r2.dev/homePageVideo.mp4' className='min-h-screen left-0 top-0 w-full h-full object-cover'playsInline autoPlay loop muted/>
    </section>
  )
}

export default VideoSection