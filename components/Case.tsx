"use client"
import React from 'react'
import { Merriweather } from 'next/font/google'
import Image from 'next/image'
import { ArrowRight } from 'lucide-react'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'],
})
const Case = () => {
  return (
    <div className='mt-16 py-22 px-22 min-h-screen bg-[#1b1b1b] text-amber-50'>
        <div><h2 className={`${merri.className} text-white text-5xl font-extralight`}><span className='py-0 px-6 rounded-full bg-amber-50 text-[#1b1b1b] mr-4 font-extralight'>04</span>CASE STUDIES</h2></div>
        <div className='h-px w-full bg-amber-50 mt-4'/>
        <div className='grid grid-cols-2 mt-18 space-y-22 justify-items-center'>
            <div>
                <div className='relative w-80 h-120'>
                    <Image src='/case-1.png' fill alt='img' className='object-cover'/>
                </div>
                <div className='space-y-2 mt-3'>
                    <h2 className={`${merri.className} text-3xl`}>INTERIROR DESIGNS</h2>
                    <button className='flex justify-center items-center px-6 py-3 rounded-full border border-amber-50 mt-4 cursor-pointer gap-2'>VIEW CASE STUDY <ArrowRight /> </button>
                </div>
            </div>
            <div>
                <div className='relative w-120 h-80'>
                    <Image src='/case-2.png' fill alt='img' className='object-cover'/>
                </div>
                <div className='space-y-2 mt-3'>
                    <h2 className={`${merri.className} text-3xl`}>CUSTOM FURNITURE</h2>
                    <button className='flex justify-center items-center px-6 py-3 rounded-full border border-amber-50 mt-4 cursor-pointer gap-2'>VIEW CASE STUDY <ArrowRight /> </button>
                </div>
            </div>
            <div>
                <div className='relative w-120 h-80'>
                    <Image src='/case-3.png' fill alt='img' className='object-cover'/>
                </div>
                <div className='space-y-2 mt-3'>
                    <h2 className={`${merri.className} text-3xl`}>REAL ESTATE</h2>
                    <button className='flex justify-center items-center px-6 py-3 rounded-full border border-amber-50 mt-4 cursor-pointer gap-2'>VIEW CASE STUDY <ArrowRight /> </button>
                </div>
            </div>
            <div>
                <div className='relative w-80 h-120'>
                    <Image src='/case-4.png' fill alt='img' className='object-cover'/>
                </div>
                <div className='space-y-2 mt-3'>
                    <h2 className={`${merri.className} text-3xl`}>VILLAS AND APARTMENTS</h2>
                    <button className='flex justify-center items-center px-6 py-3 rounded-full border border-amber-50 mt-4 cursor-pointer gap-2'>VIEW CASE STUDY <ArrowRight /> </button>
                </div>
            </div>
            
        </div>
    </div>
  )
}

export default Case