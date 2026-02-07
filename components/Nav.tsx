"use client"
import Image from 'next/image'
import React from 'react'

const Nav = () => {
  return (
    <div className='relative'>
        <ul className='text-black text-xl flex justify-center items-center gap-12'>
            <li className='cursor-pointer'>HOME</li>
            <li className='cursor-pointer'>SERVICES</li>
            <li className='cursor-pointer'>PRODUCTS</li>
            <li className='cursor-pointer'><div><Image src="/logo-2.png" width={120} height={120} alt='logo'></Image></div></li>
            <li className='cursor-pointer'>PORTFOLIO</li>
            <li className='cursor-pointer'>ABOUT</li>
            <li className='cursor-pointer'>
                <button className='cursor-pointer py-2 px-6 rounded-full bg-[#1b1b1b] text-white text-center'>
                    CONTACT US
                </button>
            </li> 
        </ul>
    </div>
  )
}

export default Nav