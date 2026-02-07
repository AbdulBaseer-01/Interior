"use client"
import React from 'react'
import { Merriweather } from 'next/font/google'
import { ArrowRight, Send } from 'lucide-react'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'],
})
const Footer = () => {
  return (
    <div className='min-h-[80vh] px-22 pt-12 pb-4 flex flex-col justify-between'>
        <div className={`${merri.className} flex justify-center items-center`}>
            <h2 className='text-7xl font-extralight text-[#1b1b1b] flex items-center gap-4'>CONTACT <span className='flex justify-center items-center p-8 rounded-full bg-[#1b1b1b] text-amber-50'><ArrowRight /></span> US </h2>
        </div>
        
        <div className="w-full text-[#1b1b1b]">

            <div className="w-full flex justify-between gap-10">
                <div className="flex flex-col gap-4">
                <span className={`${merri.className} text-lg tracking-wide`}>
                    QUICK LINKS
                </span>

                <ul className="flex flex-col gap-2 text-sm tracking-wide">
                    <li className="cursor-pointer hover:opacity-70 transition">HOME</li>
                    <li className="cursor-pointer hover:opacity-70 transition">SERVICES</li>
                    <li className="cursor-pointer hover:opacity-70 transition">PRODUCTS</li>
                    <li className="cursor-pointer hover:opacity-70 transition">PORTFOLIO</li>
                    <li className="cursor-pointer hover:opacity-70 transition">ABOUT</li>
                </ul>
                </div>
                <div className="flex flex-col gap-4 text-left">
                    <span className={`${merri.className} text-lg tracking-wide`}>
                        FOLLOW US
                    </span>

                    <ul className="flex flex-col gap-2 text-sm tracking-wide">
                        <li className="cursor-pointer hover:opacity-70 transition">FACEBOOK</li>
                        <li className="cursor-pointer hover:opacity-70 transition">INSTAGRAM</li>
                        <li className="cursor-pointer hover:opacity-70 transition">TWITTER</li>
                        <li className="cursor-pointer hover:opacity-70 transition">LINKEDIN</li>
                    </ul>
                </div>
                <div className="flex flex-col gap-4">
                    <span className={`${merri.className} text-lg tracking-wide`}>
                        NEWSLETTER
                    </span>

                    <div className="flex items-center gap-22 border-b border-[#1b1b1b]/30 pb-2">
                        <input
                        type="email"
                        placeholder="ENTER YOUR EMAIL"
                        className="outline-none text-sm tracking-wide placeholder:text-[#1b1b1b]/50"
                        />
                        <Send className="cursor-pointer hover:opacity-70 transition" size={18} />
                    </div>
                </div>

            </div>
            <div className="w-full mt-12 pt-6 border-t border-[#1b1b1b]/20 text-center text-sm tracking-wide">
                © {new Date().getFullYear()} Your Company Name. All rights reserved.
            </div>

        </div>

    </div>
  )
}

export default Footer