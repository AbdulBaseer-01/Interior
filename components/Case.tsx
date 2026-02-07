// "use client"
// import React, { useRef } from 'react'
// import { Merriweather } from 'next/font/google'
// import Image from 'next/image'
// import { ArrowRight } from 'lucide-react'
// import { motion, useScroll, useTransform } from 'framer-motion'

// const merri = Merriweather({
//   subsets: ['latin'],
//   weight: ['300','400','700','900'],
// })

// const CaseCard = ({ 
//   imageSrc, 
//   title, 
//   isPortrait = false, 
// }: {
//   imageSrc: string
//   title: string
//   isPortrait?: boolean
//   index: number
// }) => {
//   const cardRef = useRef(null)
  
//   const { scrollYProgress } = useScroll({
//     target: cardRef,
//     offset: ["start end", "end start"]
//   })

//   const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100])
//   const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1, 1.1])
//   const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2])
//   const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.7])
  
//   const textY = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40])
//   const textOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0, 1, 1, 0.8])

//   return (
//     <div ref={cardRef} className='flex flex-col items-center'>
//       <motion.div 
//         style={{ 
//           y: imageY, 
//           scale: imageScale, 
//           rotate: imageRotate,
//           opacity: imageOpacity 
//         }}
//         className={`relative w-full ${
//           isPortrait 
//             ? 'sm:w-64 lg:w-80 h-96 sm:h-120' 
//             : 'sm:w-96 lg:w-120 h-64 sm:h-80'
//         } overflow-hidden shadow-xl`}
//       >
//         <Image src={imageSrc} fill alt='img' className='object-cover rounded-lg'/>
//       </motion.div>
      
//       <motion.div 
//         style={{ y: textY, opacity: textOpacity }}
//         className={`space-y-2 mt-3 w-full ${
//           isPortrait 
//             ? 'sm:w-64 lg:w-80' 
//             : 'sm:w-96 lg:w-120'
//         }`}
//       >
//         <h2 className={`${merri.className} text-2xl lg:text-3xl`}>{title}</h2>
//         <motion.button 
//           whileHover={{ 
//             scale: 1.05, 
//             backgroundColor: 'rgba(254, 243, 199, 0.1)',
//             borderColor: 'rgba(254, 243, 199, 1)'
//           }}
//           whileTap={{ scale: 0.95 }}
//           className='flex justify-center items-center px-4 lg:px-6 py-2 lg:py-3 rounded-full border border-amber-50 mt-4 cursor-pointer gap-2 text-sm lg:text-base transition-all'
//         >
//           VIEW CASE STUDY <ArrowRight className='w-4 h-4' /> 
//         </motion.button>
//       </motion.div>
//     </div>
//   )
// }

// const Case = () => {
//   const containerRef = useRef(null)
  
//   const { scrollYProgress: headerProgress } = useScroll({
//     target: containerRef,
//     offset: ["start end", "start center"]
//   })

//   const headerY = useTransform(headerProgress, [0, 1], [50, 0])
//   const headerOpacity = useTransform(headerProgress, [0, 1], [0, 1])
//   const lineWidth = useTransform(headerProgress, [0, 1], ["0%", "100%"])

//   return (
//     <div ref={containerRef} className='mt-16 py-12 lg:py-22 px-6 lg:px-22 min-h-screen bg-[#1b1b1b] text-amber-50'>
//       <motion.div
//         style={{ y: headerY, opacity: headerOpacity }}
//       >
//         <h2 className={`${merri.className} text-white text-3xl lg:text-5xl font-extralight flex items-center flex-wrap`}>
//           <span className='py-1 px-4 lg:py-0 lg:px-6 rounded-full bg-amber-50 text-[#1b1b1b] mr-4 font-extralight text-2xl lg:text-5xl'>
//             04
//           </span>
//           <span className='mt-2 lg:mt-0'>CASE STUDIES</span>
//         </h2>
//       </motion.div>
      
//       <motion.div 
//         style={{ width: lineWidth }}
//         className='h-px bg-amber-50 mt-4'
//       />
      
//       <div className='grid grid-cols-1 md:grid-cols-2 mt-12 lg:mt-18 gap-12 lg:gap-y-22 justify-items-center'>
//         <CaseCard
//           imageSrc='/case-1.png'
//           title='INTERIOR DESIGNS'
//           isPortrait={true}
//           index={0}
//         />
        
//         <CaseCard
//           imageSrc='/case-2.png'
//           title='CUSTOM FURNITURE'
//           isPortrait={false}
//           index={1}
//         />
        
//         <CaseCard
//           imageSrc='/case-3.png'
//           title='REAL ESTATE'
//           isPortrait={false}
//           index={2}
//         />
        
//         <CaseCard
//           imageSrc='/case-4.png'
//           title='VILLAS AND APARTMENTS'
//           isPortrait={true}
//           index={3}
//         />
//       </div>
//     </div>
//   )
// }

// export default Case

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

const CaseCard = ({ 
  imageSrc, 
  title, 
  isPortrait = false, 
}: {
  imageSrc: string
  title: string
  isPortrait?: boolean
  index: number
}) => {
  const cardRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  })

  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.88, 1, 1.1])
  const imageRotate = useTransform(scrollYProgress, [0, 0.5, 1], [-2, 0, 2])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.7])
  
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [60, 0, -40])
  const textOpacity = useTransform(scrollYProgress, [0, 0.4, 0.8, 1], [0, 1, 1, 0.8])

  return (
    <div ref={cardRef} className='flex flex-col items-center w-full'>
      <motion.div 
        style={{ 
          y: imageY, 
          scale: imageScale, 
          rotate: imageRotate,
          opacity: imageOpacity 
        }}
        className={`relative w-full max-w-sm ${
          isPortrait 
            ? 'md:w-64 lg:w-80 h-80 md:h-96 lg:h-120' 
            : 'md:w-96 lg:w-120 h-80 md:h-64 lg:h-80'
        } overflow-hidden shadow-xl`}
      >
        <Image src={imageSrc} fill alt='img' className='object-cover rounded-lg'/>
      </motion.div>
      
      <motion.div 
        style={{ y: textY, opacity: textOpacity }}
        className='space-y-2 mt-3 w-full max-w-sm'
      >
        <h2 className={`${merri.className} text-2xl lg:text-3xl`}>{title}</h2>
        <motion.button 
          whileHover={{ 
            scale: 1.05, 
            backgroundColor: 'rgba(254, 243, 199, 0.1)',
            borderColor: 'rgba(254, 243, 199, 1)'
          }}
          whileTap={{ scale: 0.95 }}
          className='flex justify-center items-center px-4 lg:px-6 py-2 lg:py-3 rounded-full border border-amber-50 mt-4 cursor-pointer gap-2 text-sm lg:text-base transition-all'
        >
          VIEW CASE STUDY <ArrowRight className='w-4 h-4' /> 
        </motion.button>
      </motion.div>
    </div>
  )
}

const Case = () => {
  const containerRef = useRef(null)
  
  const { scrollYProgress: headerProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start center"]
  })

  const headerY = useTransform(headerProgress, [0, 1], [50, 0])
  const headerOpacity = useTransform(headerProgress, [0, 1], [0, 1])
  const lineWidth = useTransform(headerProgress, [0, 1], ["0%", "100%"])

  return (
    <div ref={containerRef} className='mt-16 py-12 lg:py-22 px-6 lg:px-22 min-h-screen bg-[#1b1b1b] text-amber-50'>
      <motion.div
        style={{ y: headerY, opacity: headerOpacity }}
      >
        <h2 className={`${merri.className} text-white text-3xl lg:text-5xl font-extralight flex items-center flex-wrap`}>
          <span className='py-1 px-4 lg:py-0 lg:px-6 rounded-full bg-amber-50 text-[#1b1b1b] mr-4 font-extralight text-2xl lg:text-5xl'>
            04
          </span>
          <span className='mt-2 lg:mt-0'>CASE STUDIES</span>
        </h2>
      </motion.div>
      
      <motion.div 
        style={{ width: lineWidth }}
        className='h-px bg-amber-50 mt-4'
      />
      
      <div className='grid grid-cols-1 md:grid-cols-2 mt-12 lg:mt-18 gap-12 lg:gap-y-22 justify-items-center'>
        <CaseCard
          imageSrc='/case-1.png'
          title='INTERIOR DESIGNS'
          isPortrait={true}
          index={0}
        />
        
        <CaseCard
          imageSrc='/case-2.png'
          title='CUSTOM FURNITURE'
          isPortrait={false}
          index={1}
        />
        
        <CaseCard
          imageSrc='/case-3.png'
          title='REAL ESTATE'
          isPortrait={false}
          index={2}
        />
        
        <CaseCard
          imageSrc='/case-4.png'
          title='VILLAS AND APARTMENTS'
          isPortrait={true}
          index={3}
        />
      </div>
    </div>
  )
}

export default Case