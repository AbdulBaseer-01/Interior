"use client"
import Image from 'next/image'
import React from 'react'

const Nav = () => {
  return (
    <div>
        <ul className='text-black text-xl flex justify-center items-center gap-12'>
            <li>HOME</li>
            <li>SERVICES</li>
            <li>PRODUCTS</li>
            <li><div><Image src="/logo-2.png" width={120} height={120} alt='logo'></Image></div></li>
            <li>PORTFOLIO</li>
            <li>ABOUT</li>
            <li>
                <button>
                    CONTACT US
                </button>
            </li> 
        </ul>
    </div>
  )
}

export default Nav