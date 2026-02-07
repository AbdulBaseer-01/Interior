// "use client"
// import React from 'react'
// import { Merriweather } from 'next/font/google'
// import Image from 'next/image'
// import { ArrowRight } from 'lucide-react'

// const merri = Merriweather({
//   subsets: ['latin'],
//   weight: ['300','400','700','900'],
// })
// const Projects = () => {
//   return (
//     <div className='mt-16 px-22 min-h-screen text-[#1b1b1b]'>
//         <div><h2 className={`${merri.className} text-[#1b1b1b] text-5xl`}><span className='py-0 px-6 rounded-full bg-[#1b1b1b] text-white mr-4 font-extralight'>03</span>OUR PRODUCTS</h2></div>
//         <div className='h-px w-full bg-[#1b1b1b] mt-4'/>
//         <div className='grid grid-cols-2 mt-18 space-y-22 justify-items-center'>
//             <div>
//                 <div className='relative w-120 h-80'>
//                     <Image src='/products-1.png' fill alt='img' className='object-cover'/>
//                 </div>
//                 <div className='space-y-2 mt-3'>
//                     <p className='text-[#230000] tracking-tighter'>EXQUISITE</p>
//                     <h2 className={`${merri.className} text-3xl`}>KITCHENS</h2>
//                     <button className='flex justify-center items-center px-6 py-3 rounded-full border border-[#1b1b1b] mt-4 cursor-pointer gap-2'>EXPLORE THE COLLECTION <ArrowRight /> </button>
//                 </div>
//             </div>
//             <div>
//                 <div className='relative w-120 h-80'>
//                     <Image src='/products-2.png' fill alt='img' className='object-cover'/>
//                 </div>
//                 <div className='space-y-2 mt-3'>
//                     <p className='text-[#230000] tracking-tighter'>PERFECT MATCH</p>
//                     <h2 className={`${merri.className} text-3xl`}>FITTED FURNITURE</h2>
//                     <button className='flex justify-center items-center px-6 py-3 rounded-full border border-[#1b1b1b] mt-4 cursor-pointer gap-2'>EXPLORE THE COLLECTION <ArrowRight /> </button>
//                 </div>
//             </div>
//             <div>
//                 <div className='relative w-120 h-80'>
//                     <Image src='/products-3.png' fill alt='img' className='object-cover'/>
//                 </div>
//                 <div className='space-y-2 mt-3'>
//                     <p className='text-[#230000] tracking-tighter'>FRESH</p>
//                     <h2 className={`${merri.className} text-3xl`}>BATHROOM CABINETS</h2>
//                     <button className='flex justify-center items-center px-6 py-3 rounded-full border border-[#1b1b1b] mt-4 cursor-pointer gap-2'>EXPLORE THE COLLECTION <ArrowRight /> </button>
//                 </div>
//             </div>
//             <div>
//                 <div className='relative w-120 h-80'>
//                     <Image src='/products-4.png' fill alt='img' className='object-cover'/>
//                 </div>
//                 <div className='space-y-2 mt-3'>
//                     <p className='text-[#230000] tracking-tighter'>ELEGANT COVER</p>
//                     <h2 className={`${merri.className} text-3xl`}>INTERIOR DOORS</h2>
//                     <button className='flex justify-center items-center px-6 py-3 rounded-full border border-[#1b1b1b] mt-4 cursor-pointer gap-2'>EXPLORE THE COLLECTION <ArrowRight /> </button>
//                 </div>
//             </div>
//         </div>
//         <div className='w-full h-px bg-[#1b1b1b]'/>
//         <div className='mt-8 w-full flex justify-center'>
//             <button className='bg-[#1b1b1b] px-6 py-2 rounded-full text-amber-50 flex justify-items-center gap-2 align-middle'>EXPLORE ALL COLLECTION <ArrowRight /> </button>
//         </div>
//     </div>
//   )
// }

// export default Projects

"use client"
import React, { useRef } from 'react'
import { Merriweather } from 'next/font/google'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'],
})

const ProductCard = ({ 
  imageSrc, 
  category, 
  title,  
}: {
  imageSrc: string
  category: string
  title: string
  index: number
}) => {
  const cardRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  })

  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -80])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 1.08])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.7])
  
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [50, 0, -30])
  const textOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0, 1, 1, 0.8])

  return (
    <div ref={cardRef} className='flex flex-col items-center px-4'>
      <motion.div 
        style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
        className='relative w-80 lg:w-120 h-72 lg:h-80 overflow-hidden'
      >
        <Image src={imageSrc} fill alt='img' className='object-cover rounded-lg'/>
      </motion.div>
      
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className='space-y-2 mt-3 w-full sm:w-96 lg:w-120'
      >
        <p className='text-[#230000] tracking-tighter text-sm'>{category}</p>
        <h2 className={`${merri.className} text-2xl lg:text-3xl`}>{title}</h2>
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: 'rgba(27, 27, 27, 0.05)' }}
          whileTap={{ scale: 0.95 }}
          className='flex justify-center items-center px-4 lg:px-6 py-2 lg:py-3 rounded-full border border-[#1b1b1b] mt-4 cursor-pointer gap-2 text-sm lg:text-base transition-colors'
        >
          EXPLORE THE COLLECTION <ArrowRight className='w-4 h-4' /> 
        </motion.button>
      </motion.div>
    </div>
  )
}

const Projects = () => {
  const containerRef = useRef(null)
  const bottomRef = useRef(null)
  
  const { scrollYProgress: headerProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start center"]
  })

  const { scrollYProgress: bottomProgress } = useScroll({
    target: bottomRef,
    offset: ["start end", "start center"]
  })

  const headerY = useTransform(headerProgress, [0, 1], [50, 0])
  const headerOpacity = useTransform(headerProgress, [0, 1], [0, 1])
  const lineWidth = useTransform(headerProgress, [0, 1], ["0%", "100%"])
  
  const bottomLineWidth = useTransform(bottomProgress, [0, 1], ["0%", "100%"])
  const bottomButtonY = useTransform(bottomProgress, [0, 1], [30, 0])
  const bottomButtonOpacity = useTransform(bottomProgress, [0, 1], [0, 1])

  return (
    <div ref={containerRef} className='mt-16 px-2 lg:px-22 min-h-screen text-[#1b1b1b] pb-16'>
      <motion.div
        style={{ y: headerY, opacity: headerOpacity }}
      >
        <h2 className={`${merri.className} text-[#1b1b1b] text-3xl lg:text-5xl flex items-center flex-wrap`}>
          <span className='py-1 px-4 lg:py-0 lg:px-6 rounded-full bg-[#1b1b1b] text-white mr-4 font-extralight text-2xl lg:text-5xl'>
            03
          </span>
          <span className='mt-2 lg:mt-0'>OUR PRODUCTS</span>
        </h2>
      </motion.div>
      
      <motion.div 
        style={{ width: lineWidth }}
        className='h-px bg-[#1b1b1b] mt-4'
      />
      
      <div className='grid grid-cols-1 md:grid-cols-2 mt-12 lg:mt-18 gap-12 lg:gap-y-22 justify-items-center w-full'>
        <ProductCard
          imageSrc='/products-1.png'
          category='EXQUISITE'
          title='KITCHENS'
          index={0}
        />
        
        <ProductCard
          imageSrc='/products-2.png'
          category='PERFECT MATCH'
          title='FITTED FURNITURE'
          index={1}
        />
        
        <ProductCard
          imageSrc='/products-3.png'
          category='FRESH'
          title='BATHROOM CABINETS'
          index={2}
        />
        
        <ProductCard
          imageSrc='/products-4.png'
          category='ELEGANT COVER'
          title='INTERIOR DOORS'
          index={3}
        />
      </div>
      
      <div ref={bottomRef} className='mt-12 lg:mt-16'>
        <motion.div 
          style={{ width: bottomLineWidth }}
          className='w-full h-px bg-[#1b1b1b]'
        />
        
        <motion.div 
          style={{ y: bottomButtonY, opacity: bottomButtonOpacity }}
          className='mt-8 w-full flex justify-center'
        >
          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: '#2d2d2d' }}
            whileTap={{ scale: 0.95 }}
            className='bg-[#1b1b1b] px-4 lg:px-6 py-2 lg:py-3 rounded-full text-amber-50 flex items-center gap-2 text-sm lg:text-base transition-colors'
          >
            EXPLORE ALL COLLECTION <ArrowRight className='w-4 h-4' /> 
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default Projects