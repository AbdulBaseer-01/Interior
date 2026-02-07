// "use client"
// import React from 'react'
// import { Merriweather } from 'next/font/google'
// import Image from 'next/image'

// const merri = Merriweather({
//   subsets: ['latin'],
//   weight: ['300','400','700','900'], 
// })

// const About = () => {
//   return (
//     <div className='mt-16 px-22 min-h-screen '>
//         <div><h2 className={`${merri.className} text-[#1b1b1b] text-5xl`}><span className='py-0 px-6 rounded-full bg-[#1b1b1b] text-white mr-4 font-extralight'>01</span>ABOUT OTTO</h2></div>
//         <div className='h-px w-full bg-[#1b1b1b] mt-4'/>
//         <div className='text-[#1b1b1b] text-xl mt-22 flex justify-center items-center gap-12 px-8'>
//             <div className='w-110 h-85 relative'>
//                 <Image src='/hero-3.png' fill alt='img' className='object-cover'/>
//             </div>
//             <div className='w-xl'>
//                 <i >AT OTTO, WE OFFER A WIDE RANGE OF INTERIOR DESIGN AND CUSTOM FURNITUR MANUFACTURING SERVICES TO MEET THE
//                 NEEDS AND EXPECTATIONS OF OUR CLIENTS.</i>
//                 <div className="w-auto h-80 relative mt-4">
//                     <Image
//                         src="/about-2-2.png"
//                         fill
//                         alt="img"
//                         className="object-cover"
//                     />
//                 </div>
//             </div>
//         </div>
//     </div>
//   )
// }

// export default About

"use client"
import React, { useRef } from 'react'
import { Merriweather } from 'next/font/google'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'], 
})

const About = () => {
  const containerRef = useRef(null)
  const contentRef = useRef(null)
  
  const { scrollYProgress: headerProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start center"]
  })

  const { scrollYProgress: contentProgress } = useScroll({
    target: contentRef,
    offset: ["start end", "end start"]
  })

  const headerY = useTransform(headerProgress, [0, 1], [50, 0])
  const headerOpacity = useTransform(headerProgress, [0, 1], [0, 1])
  
  const lineWidth = useTransform(headerProgress, [0, 1], ["0%", "100%"])
  
  const leftImageY = useTransform(contentProgress, [0, 0.5, 1], [100, 0, -50])
  const leftImageScale = useTransform(contentProgress, [0, 0.5, 1], [0.9, 1, 1.05])
  const leftImageOpacity = useTransform(contentProgress, [0, 0.3, 0.8, 1], [0, 1, 1, 0.8])
  
  const rightTextY = useTransform(contentProgress, [0, 0.5, 1], [80, 0, -40])
  const rightTextOpacity = useTransform(contentProgress, [0, 0.4, 0.8, 1], [0, 1, 1, 0.8])
  
  const rightImageY = useTransform(contentProgress, [0, 0.5, 1], [60, 0, -30])
  const rightImageScale = useTransform(contentProgress, [0.3, 0.6, 1], [0.95, 1, 1.03])

  return (
    <div ref={containerRef} className='mt-16 px-6 md:px-12 lg:px-22 min-h-screen pb-16'>
        <motion.div
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <h2 className={`${merri.className} text-[#1b1b1b] text-3xl md:text-4xl lg:text-5xl flex items-center flex-wrap`}>
            <span className='py-1 px-4 md:py-0 md:px-6 rounded-full bg-[#1b1b1b] text-white mr-4 font-extralight text-2xl md:text-4xl lg:text-5xl'>
              01
            </span>
            <span className='mt-2 md:mt-0'>ABOUT OTTO</span>
          </h2>
        </motion.div>
        
        <motion.div 
          style={{ width: lineWidth }}
          className='h-px bg-[#1b1b1b] mt-4'
        />
        
        <div ref={contentRef} className='text-[#1b1b1b] text-lg md:text-xl mt-12 md:mt-22 flex flex-col lg:flex-row justify-center items-center gap-8 md:gap-12 px-4 md:px-8'>
            <motion.div 
              style={{ 
                y: leftImageY, 
                scale: leftImageScale, 
                opacity: leftImageOpacity 
              }}
              className='w-full lg:w-110 h-64 md:h-96 lg:h-85 relative'
            >
                <Image 
                  src='/hero-3.png' 
                  fill 
                  alt='img' 
                  className='object-cover rounded-lg'
                />
            </motion.div>
            
            <div className='w-full lg:w-xl'>
                <motion.i 
                  style={{ y: rightTextY, opacity: rightTextOpacity }}
                  className='block text-base md:text-lg lg:text-xl leading-relaxed'
                >
                  AT OTTO, WE OFFER A WIDE RANGE OF INTERIOR DESIGN AND CUSTOM FURNITURE MANUFACTURING SERVICES TO MEET THE
                  NEEDS AND EXPECTATIONS OF OUR CLIENTS.
                </motion.i>
                
                <motion.div 
                  style={{ 
                    y: rightImageY, 
                    scale: rightImageScale 
                  }}
                  className="w-full h-48 md:h-64 lg:h-80 relative mt-4 md:mt-6"
                >
                    <Image
                        src="/about-2-2.png"
                        fill
                        alt="img"
                        className="object-cover rounded-lg"
                    />
                </motion.div>
            </div>
        </div>
    </div>
  )
}

export default About