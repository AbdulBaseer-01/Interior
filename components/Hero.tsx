// "use client"
// import Image from 'next/image'
// import React from 'react'
// import { Merriweather } from 'next/font/google'

// const merri = Merriweather({
//   subsets: ['latin'],
//   weight: ['300','400','700','900'],
// })
// const Hero = () => {
//   return (
//     <div className="h-[80vh] flex items-center justify-center">
//         <div className="relative w-[85vw] h-[75vh] overflow-hidden shadow-2xl border border-neutral-200 bg-white">
            
//             <Image
//             src="/head-2.png"
//             fill
//             alt="head"
//             className="object-cover"
//             />
//             <div className='absolute bg-black/40 w-full h-full'/>
//             <div className={`${merri.className} absolute flex justify-center items-center text-center h-full w-full`}>
//                 <h2 className='text-[4rem] font-light text-amber-50'>ADD THE GREATEST <br /> JOY OF <span className='border px-2 py-1 rounded-full'>LIVING.</span></h2>
//             </div>

//         </div>
//     </div>

//   )
// }

// export default Hero

"use client"
import Image from 'next/image'
import React from 'react'
import { Merriweather } from 'next/font/google'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'],
})

const Hero = () => {
  const containerRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  })

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8])
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1, 1.2])
  const overlayOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.6, 0.4, 0.6])

  return (
    <div ref={containerRef} className="min-h-[80vh] md:h-[80vh] flex items-center justify-center py-8 md:py-0 px-4 md:px-0">
        <motion.div 
          style={{ scale, opacity }}
          className="relative w-full md:w-[85vw] h-[60vh] md:h-[75vh] overflow-hidden shadow-2xl border border-neutral-200 bg-white"
        >
            
            <motion.div
              style={{ scale: imageScale }}
              className="w-full h-full"
            >
              <Image
                src="/head-2.png"
                fill
                alt="head"
                className="object-cover"
                priority
              />
            </motion.div>

            <motion.div 
              style={{ opacity: overlayOpacity }}
              className='absolute bg-black/40 w-full h-full top-0'
            />

            <div className={`${merri.className} absolute flex justify-center items-center text-center h-full w-full top-0 px-4`}>
                <motion.h2 
                  style={{ y }}
                  className='text-3xl sm:text-4xl md:text-5xl lg:text-[4rem] font-light text-amber-50 leading-tight'
                >
                  ADD THE GREATEST
                  <br /> 
                  JOY OF{' '}
                  <span className='border border-amber-50/50 px-2 md:px-3 py-1 rounded-full inline-block mt-2 md:mt-0'>
                    LIVING.
                  </span>
                </motion.h2>
            </div>

        </motion.div>
    </div>
  )
}

export default Hero