"use client"
import React from 'react'
import { Merriweather } from 'next/font/google'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'],
})
const Projects = () => {
  return (
    <div className='mt-16 px-22 min-h-screen text-[#1b1b1b]'>
        <div><h2 className={`${merri.className} text-[#1b1b1b] text-5xl`}><span className='py-0 px-6 rounded-full bg-[#1b1b1b] text-white mr-4 font-extralight'>03</span>OUR PRODUCTS</h2></div>
        <div className='h-px w-full bg-[#1b1b1b] mt-4'/>
        <div className='grid grid-cols-2 mt-18 space-y-22 justify-items-center'>
            <div>
                <div className='relative w-120 h-80'>
                    <Image src='/products-1.png' fill alt='img' className='object-cover'/>
                </div>
                <div className='space-y-2 mt-3'>
                    <p className='text-[#230000] tracking-tighter'>EXQUISITE</p>
                    <h2 className={`${merri.className} text-3xl`}>KITCHENS</h2>
                    <button className='flex justify-center items-center px-6 py-3 rounded-full border border-[#1b1b1b] mt-4 cursor-pointer gap-2'>EXPLORE THE COLLECTION <ArrowRight /> </button>
                </div>
            </div>
            <div>
                <div className='relative w-120 h-80'>
                    <Image src='/products-2.png' fill alt='img' className='object-cover'/>
                </div>
                <div className='space-y-2 mt-3'>
                    <p className='text-[#230000] tracking-tighter'>PERFECT MATCH</p>
                    <h2 className={`${merri.className} text-3xl`}>FITTED FURNITURE</h2>
                    <button className='flex justify-center items-center px-6 py-3 rounded-full border border-[#1b1b1b] mt-4 cursor-pointer gap-2'>EXPLORE THE COLLECTION <ArrowRight /> </button>
                </div>
            </div>
            <div>
                <div className='relative w-120 h-80'>
                    <Image src='/products-3.png' fill alt='img' className='object-cover'/>
                </div>
                <div className='space-y-2 mt-3'>
                    <p className='text-[#230000] tracking-tighter'>FRESH</p>
                    <h2 className={`${merri.className} text-3xl`}>BATHROOM CABINETS</h2>
                    <button className='flex justify-center items-center px-6 py-3 rounded-full border border-[#1b1b1b] mt-4 cursor-pointer gap-2'>EXPLORE THE COLLECTION <ArrowRight /> </button>
                </div>
            </div>
            <div>
                <div className='relative w-120 h-80'>
                    <Image src='/products-4.png' fill alt='img' className='object-cover'/>
                </div>
                <div className='space-y-2 mt-3'>
                    <p className='text-[#230000] tracking-tighter'>ELEGANT COVER</p>
                    <h2 className={`${merri.className} text-3xl`}>INTERIOR DOORS</h2>
                    <button className='flex justify-center items-center px-6 py-3 rounded-full border border-[#1b1b1b] mt-4 cursor-pointer gap-2'>EXPLORE THE COLLECTION <ArrowRight /> </button>
                </div>
            </div>
        </div>
        <div className='w-full h-px bg-[#1b1b1b]'/>
        <div className='mt-8 w-full flex justify-center'>
            <button className='bg-[#1b1b1b] px-6 py-2 rounded-full text-amber-50 flex justify-items-center gap-2 align-middle'>EXPLORE ALL COLLECTION <ArrowRight /> </button>
        </div>
    </div>
  )
}

export default Projects