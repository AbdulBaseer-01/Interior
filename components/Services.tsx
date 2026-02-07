"use client"
import React, { useRef } from 'react'
import { Merriweather } from 'next/font/google'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'], 
})

const ServiceItem = ({ 
  imageSrc, 
  title1, 
  title2, 
  description, 
  imageLeft = false, 
}: {
  imageSrc: string
  title1: string
  title2: string
  description: string
  imageLeft?: boolean
  index: number
}) => {
  const itemRef = useRef(null)
  
  const { scrollYProgress } = useScroll({
    target: itemRef,
    offset: ["start end", "end start"]
  })

  const imageY = useTransform(scrollYProgress, [0, 0.5, 1], [100, 0, -100])
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 1.1])
  const imageOpacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0.6])
  
  const textY = useTransform(scrollYProgress, [0, 0.5, 1], [80, 0, -80])
  const textOpacity = useTransform(scrollYProgress, [0, 0.4, 0.7, 1], [0, 1, 1, 0.6])
  
  const dashRotate = useTransform(scrollYProgress, [0, 1], [0, 360])

  return (
    <div ref={itemRef} className={`flex flex-col ${imageLeft ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-22 mt-12 lg:mt-22 items-center`}>
      <motion.div 
        style={{ y: imageY, scale: imageScale, opacity: imageOpacity }}
        className='relative h-64 w-64 sm:h-80 sm:w-80 lg:h-90 lg:w-90 shrink-0'
      >
        <Image src={imageSrc} fill alt='img' className='object-cover rounded-lg' />
      </motion.div>
      
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className='w-full lg:w-auto'
      >
        <div className='max-w-xl'>
          <div className={`${merri.className} flex items-center md:justify-normal justify-center text-amber-200 gap-6 lg:gap-12`}>
            <motion.span 
              style={{ rotate: dashRotate }}
              className='text-6xl lg:text-9xl font-extralight'
            >
              -
            </motion.span>
            <div>
              <h2 className='text-4xl lg:text-6xl'>{title1}</h2>
              <h3 className='text-2xl lg:text-4xl mt-2'>{title2}</h3>
            </div>
          </div>
          <p className='leading-loose text-sm lg:text-md mt-4 text-white'>
            {description}
          </p>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05, backgroundColor: 'rgba(254, 243, 199, 0.1)' }}
          whileTap={{ scale: 0.95 }}
          className='flex justify-center items-center px-6 py-3 rounded-full border border-amber-100 mt-4 cursor-pointer gap-2 text-white transition-colors'
        >
          LEARN MORE <ArrowRight className='w-4 h-4' /> 
        </motion.button>
      </motion.div>
    </div>
  )
}

const Services = () => {
  const containerRef = useRef(null)
  
  const { scrollYProgress: headerProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "start center"]
  })

  const headerY = useTransform(headerProgress, [0, 1], [50, 0])
  const headerOpacity = useTransform(headerProgress, [0, 1], [0, 1])
  const lineWidth = useTransform(headerProgress, [0, 1], ["0%", "100%"])

  return (
    <div ref={containerRef} className='bg-[#1b1b1b] min-h-screen py-12 px-6 lg:px-22'>
      <motion.div
        style={{ y: headerY, opacity: headerOpacity }}
      >
        <h2 className={`${merri.className} text-amber-50 text-3xl lg:text-5xl font-light flex items-center flex-wrap`}>
          <span className='py-1 px-4 lg:py-0 lg:px-6 rounded-full bg-amber-50 text-[#1b1b1b] mr-4 font-extralight text-2xl lg:text-5xl'>
            02
          </span>
          <span className='mt-2 lg:mt-0'>OUR SERVICES</span>
        </h2>
      </motion.div>
      
      <motion.div 
        style={{ width: lineWidth }}
        className='h-px bg-amber-50/30 mt-6'
      />
      
      <div className='flex flex-col justify-center items-center gap-8 lg:gap-16'>
        <ServiceItem
          imageSrc='/services-1.png'
          title1='INTERIOR'
          title2='DESIGN'
          description="OUR TEAM OF INTERIOR DESIGN EXPERTS WORKS CLOSELY WITH CLIENTS TO CREATE UNIQUE AND PERSONALIZED LIVING SPACES. WE FOCUS ON FUNCTIONALITY AND AESTHETICS, ENSURING THAT EACH SPACE IS OPTIMALLY DESIGNED TO SUIT OUR CLIENTS' LIFESTYLES AND PREFERENCES."
          imageLeft={false}
          index={0}
        />
        
        <ServiceItem
          imageSrc='/services-2.png'
          title1='CUSTOM'
          title2='FURNITURE'
          description="WE CREATE CUSTOM-MADE FURNITURE, DESIGNED SPECIFICALLY TO FIT THE SPACE AND STYLE OF EACH PROJECT. OUR SKILLED CRAFTSMEN HANDLE THE MANUFACTURING OF EACH PIECE USING THE HIGHEST QUALITY MATERIALS AND CUTTING EDGE FABRICATION TECHNIQUES, ENSURING DURABILITY AND EXCEPTIONAL AESTHETICS."
          imageLeft={true}
          index={1}
        />
        
        <ServiceItem
          imageSrc='/services-3.png'
          title1='REAL ESTATE'
          title2='PROJECT DESIGN'
          description="WE PROVIDE INTERIOR DESIGN SERVICES FOR REAL ESTATE PROJECTS, INCLUDING RESIDENTIAL AND COMMERCIAL DEVELOPMENTS. WE COLLABORATE WITH ARCHITECTS, DEVELOPERS, AND OTHER INDUSTRY PROFESSIONALS TO CREATE INTERIOR DESIGNS THAT ENHANCE THE ARCHITECTURE AND MAXIMIZE THE APPEAL AND FUNCTIONALITY OF EACH PROPERTY."
          imageLeft={false}
          index={2}
        />
        
        <ServiceItem
          imageSrc='/services-4.png'
          title1='APARTMENTS'
          title2='AND VILLAS'
          description="WE OFFER INTERIOR DESIGN SOLUTIONS FOR PRIVATE VILLAS AND LUXURY APARTMENTS, ENSURING THAT EACH SPACE REFLECTS THE STYLE AND PERSONALITY OF THE HOMEOWNERS. FROM MATERIAL AND FINISH SELECTION TO SPACE PLANNING AND LIGHTING, WE TAKE CARE OF EVERY DETAIL TO CREATE A WELCOMING AND LUXURIOUS ENVIRONMENT."
          imageLeft={true}
          index={3}
        />
      </div>
    </div>
  )
}

export default Services