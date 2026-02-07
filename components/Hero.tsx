"use client"
import Image from 'next/image'
import React from 'react'
import { Merriweather } from 'next/font/google'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'],
})
const Hero = () => {
  return (
    <div className="h-[80vh] flex items-center justify-center">
        <div className="relative w-[85vw] h-[75vh] overflow-hidden shadow-2xl border border-neutral-200 bg-white">
            
            <Image
            src="/head-2.png"
            fill
            alt="head"
            className="object-cover"
            />
            <div className='absolute bg-black/40 w-full h-full'/>
            <div className={`${merri.className} absolute flex justify-center items-center text-center h-full w-full`}>
                <h2 className='text-[4rem] font-light text-amber-50'>ADD THE GREATEST <br /> JOY OF <span className='border px-2 py-1 rounded-full'>LIVING.</span></h2>
            </div>

        </div>
    </div>

  )
}

export default Hero