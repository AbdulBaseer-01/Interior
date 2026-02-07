"use client"
import React from 'react'
// import Image from 'next/image'
import { Merriweather } from 'next/font/google'
import { ArrowRight } from 'lucide-react'
import Image from 'next/image'
const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'], 
})

const Services = () => {
  return (
    <div className='bg-[#1b1b1b] min-h-screen py-12 px-22'>
        <div><h2 className={`${merri.className} text-amber-50 text-5xl font-light`}><span className='py-0 px-6 rounded-full bg-amber-50 text-[#1b1b1b] mr-4 font-extralight'>02</span>OUR SERVICES</h2></div>
        <div className='h-px w-full bg-amber-50/30 mt-6' />
        <div className='flex flex-col justify-center items-center gap-16'>
        <div className='flex gap-22 mt-22'>
            <div>
                <div className='max-w-xl'>
                    <div className={`${merri.className} flex items-center text-amber-200 gap-12`}>
                        <span className='text-9xl font-extralight'>-</span>
                        <div>
                            <h2 className='text-6xl'>INTERIOR</h2>
                            <h3 className='text-4xl mt-2'>DESIGN</h3>
                        </div>
                    </div>
                    <p className='leading-loose text-md mt-4'>
                        OUR TEAM OF INTEROIOR DESIGN EXPERTS WORKS CLOSELY WITH CLIENTS TO CREATE UNIQUE AND PERSONALIZED LIVING SPACES. WE FOCUS ON FUNCTIONALITY AND AESTHETICS. ENSURING THAT EACH SPACE IS OPTIMALLY DESIGNED TO SUIT OUR CLIENTS{`'`} LIFESTYLES AND PREFERENCES.
                    </p>
                </div>
                <button className='flex justify-center items-center px-6 py-3 rounded-full border border-amber-100 mt-4 cursor-pointer gap-2'>LEARN MORE <ArrowRight /> </button>
            </div>
            <div className='relative h-90 w-90'>
                <Image src='/services-1.png' fill alt='img' />
            </div>
        </div>
        <div className='flex gap-22 mt-22'>
            <div className='relative h-90 w-90'>
                <Image src='/services-2.png' fill alt='img' />
            </div>
            <div>
                <div className='max-w-xl'>
                    <div className={`${merri.className} flex items-center text-amber-200 gap-12`}>
                        <span className='text-9xl font-extralight'>-</span>
                        <div>
                            <h2 className='text-6xl'>CUSTOM</h2>
                            <h3 className='text-4xl mt-2'>FURNITURE</h3>
                        </div>
                    </div>
                    <p className='leading-loose text-md mt-4'>
                        WE CREATE CUSTOM-MADE FURNITURE. DESIGNED SPECIFICALLY TO FIT THE SPACE AND STYLE OF EACH PROJECT. OUR SKILLED CRAFTSMEN HANDLE THE MANUFACTURING OF EACH PIECE USING THE HIGHEST QUALITY MATERLIALS AND CUTTING EDGE FABRICATION TECHNIQUES, ENSURING DURABILITY AND EXCEPTIONAL AESTHETICS.
                    </p>
                </div>
                <button className='flex justify-center items-center px-6 py-3 rounded-full border border-amber-100 mt-4 cursor-pointer gap-2'>LEARN MORE <ArrowRight /> </button>
            </div>
        </div>
        <div className='flex gap-22 mt-22'>
            <div>
                <div className='max-w-xl'>
                    <div className={`${merri.className} flex items-center text-amber-200 gap-12`}>
                        <span className='text-9xl font-extralight'>-</span>
                        <div>
                            <h2 className='text-6xl'>REAL ESTATE</h2>
                            <h3 className='text-4xl mt-2'>PROJECT DESIGN</h3>
                        </div>
                    </div>
                    <p className='leading-loose text-md mt-4'>
                        WE PROVIDE INTERIOR DESIGN SERVICES FOR REAL ESTATE PROJECTS.
                        INCLUDING RESIDENTIAL AND COMMERCIAL DEVELOPMENTS. WE COLLABORATE WITH ARCHITECTS, DEVELOPERS, AND OTHER INDUSTRY PROFESSIONALS TO CREATE INTERIOR DESIGNS THAT ENHANCE THE ARCHITECTURE AND MAXIMIZE THE APPEAL AND FUNCTIONALITY OF EACH PROPERTY.
                    </p>
                </div>
                <button className='flex justify-center items-center px-6 py-3 rounded-full border border-amber-100 mt-4 cursor-pointer gap-2'>LEARN MORE <ArrowRight /> </button>
            </div>
            <div className='relative h-90 w-90'>
                <Image src='/services-3.png' fill alt='img' />
            </div>
        </div>
        <div className='flex gap-22 mt-22'>
            <div className='relative h-90 w-90'>
                <Image src='/services-4.png' fill alt='img' />
            </div>
            <div>
                <div className='max-w-xl'>
                    <div className={`${merri.className} flex items-center text-amber-200 gap-12`}>
                        <span className='text-9xl font-extralight'>-</span>
                        <div>
                            <h2 className='text-6xl'>APARTMENTS</h2>
                            <h3 className='text-4xl mt-2'>AND VILLAS</h3>
                        </div>
                    </div>
                    <p className='leading-loose text-md mt-4'>
                        WE OFFER INTERIOR DESIGN SOLUTIONS FOR PRIVATE VILLAS AND LUXURY APARTMENTS, ENSURING THAT EACH SPACE REFLECTS THE STYLE AND PERSONALITY OF THE HOMEOWNERS.
                        FROM MATERIAL AND FINISH SELECTION TO SPACE PLANNING AND LIGHTING, WE TAKE CARE OF EVERY DETAIL TO CREATE A WELCOMING AND LUXURIOUS ENVIRONMENT.
                    </p>
                </div>
                <button className='flex justify-center items-center px-6 py-3 rounded-full border border-amber-100 mt-4 cursor-pointer gap-2'>LEARN MORE <ArrowRight /> </button>
            </div>
        </div>
        </div>
    </div>
  )
}

export default Services