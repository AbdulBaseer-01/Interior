"use client"
import React from 'react'
import { Merriweather } from 'next/font/google'
import Image from 'next/image'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'], 
})

const About = () => {
  return (
    <div className='mt-16 px-22 min-h-screen '>
        <div><h2 className={`${merri.className} text-[#1b1b1b] text-5xl`}><span className='py-0 px-6 rounded-full bg-[#1b1b1b] text-white mr-4 font-extralight'>01</span>ABOUT OTTO</h2></div>
        <div className='h-px w-full bg-[#1b1b1b] mt-4'/>
        <div className='text-[#1b1b1b] text-xl mt-22 flex justify-center items-center gap-12 px-8'>
            <div className='w-110 h-85 relative'>
                <Image src='/hero-3.png' fill alt='img' className='object-cover'/>
            </div>
            <div className='w-xl'>
                <i >AT OTTO, WE OFFER A WIDE RANGE OF INTERIOR DESIGN AND CUSTOM FURNITUR MANUFACTURING SERVICES TO MEET THE
                NEEDS AND EXPECTATIONS OF OUR CLIENTS.</i>
                <div className="w-auto h-80 relative mt-4">
                    <Image
                        src="/about-2-2.png"
                        fill
                        alt="img"
                        className="object-cover"
                    />
                </div>
            </div>
        </div>
    </div>
  )
}

export default About