// "use client"
// import React from 'react'
// import { Merriweather } from 'next/font/google'
// import { ArrowRight, Send } from 'lucide-react'

// const merri = Merriweather({
//   subsets: ['latin'],
//   weight: ['300','400','700','900'],
// })
// const Footer = () => {
//   return (
//     <div className='min-h-[80vh] px-22 pt-12 pb-4 flex flex-col justify-between'>
//         <div className={`${merri.className} flex justify-center items-center`}>
//             <h2 className='text-7xl font-extralight text-[#1b1b1b] flex items-center gap-4'>CONTACT <span className='flex justify-center items-center p-8 rounded-full bg-[#1b1b1b] text-amber-50'><ArrowRight /></span> US </h2>
//         </div>
        
//         <div className="w-full text-[#1b1b1b]">

//             <div className="w-full flex justify-between gap-10">
//                 <div className="flex flex-col gap-4">
//                 <span className={`${merri.className} text-lg tracking-wide`}>
//                     QUICK LINKS
//                 </span>

//                 <ul className="flex flex-col gap-2 text-sm tracking-wide">
//                     <li className="cursor-pointer hover:opacity-70 transition">HOME</li>
//                     <li className="cursor-pointer hover:opacity-70 transition">SERVICES</li>
//                     <li className="cursor-pointer hover:opacity-70 transition">PRODUCTS</li>
//                     <li className="cursor-pointer hover:opacity-70 transition">PORTFOLIO</li>
//                     <li className="cursor-pointer hover:opacity-70 transition">ABOUT</li>
//                 </ul>
//                 </div>
//                 <div className="flex flex-col gap-4 text-left">
//                     <span className={`${merri.className} text-lg tracking-wide`}>
//                         FOLLOW US
//                     </span>

//                     <ul className="flex flex-col gap-2 text-sm tracking-wide">
//                         <li className="cursor-pointer hover:opacity-70 transition">FACEBOOK</li>
//                         <li className="cursor-pointer hover:opacity-70 transition">INSTAGRAM</li>
//                         <li className="cursor-pointer hover:opacity-70 transition">TWITTER</li>
//                         <li className="cursor-pointer hover:opacity-70 transition">LINKEDIN</li>
//                     </ul>
//                 </div>
//                 <div className="flex flex-col gap-4">
//                     <span className={`${merri.className} text-lg tracking-wide`}>
//                         NEWSLETTER
//                     </span>

//                     <div className="flex items-center gap-22 border-b border-[#1b1b1b]/30 pb-2">
//                         <input
//                         type="email"
//                         placeholder="ENTER YOUR EMAIL"
//                         className="outline-none text-sm tracking-wide placeholder:text-[#1b1b1b]/50"
//                         />
//                         <Send className="cursor-pointer hover:opacity-70 transition" size={18} />
//                     </div>
//                 </div>

//             </div>
//             <div className="w-full mt-12 pt-6 border-t border-[#1b1b1b]/20 text-center text-sm tracking-wide">
//                 © {new Date().getFullYear()} Your Company Name. All rights reserved.
//             </div>

//         </div>

//     </div>
//   )
// }

// export default Footer


"use client"
import React, { useRef } from 'react'
import { Merriweather } from 'next/font/google'
import { ArrowRight, Send } from 'lucide-react'
import { motion, useScroll, useTransform, useMotionValue, useSpring } from 'framer-motion'

const merri = Merriweather({
  subsets: ['latin'],
  weight: ['300','400','700','900'],
})

const Footer = () => {
  const containerRef = useRef(null)
  const contactRef = useRef(null)
  const circleRef = useRef<HTMLDivElement>(null)
  
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springX = useSpring(mouseX, { stiffness: 150, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 150, damping: 20 })

  const { scrollYProgress: contactProgress } = useScroll({
    target: contactRef,
    offset: ["start end", "center center"]
  })

  const { scrollYProgress: footerProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  })

  const contactScale = useTransform(contactProgress, [0, 0.5, 1], [0.8, 1, 1.05])
  const contactOpacity = useTransform(contactProgress, [0, 0.5, 1], [0, 1, 1])
  const contactY = useTransform(contactProgress, [0, 1], [100, 0])
  
  const circleRotate = useTransform(contactProgress, [0, 1], [0, 360])
  const circleScale = useTransform(contactProgress, [0, 0.5, 1], [0.5, 1, 1.1])
  
  const word1Y = useTransform(contactProgress, [0, 0.5, 1], [50, 0, -20])
  const word2Y = useTransform(contactProgress, [0, 0.5, 1], [80, 0, -30])
  
  const footerContentY = useTransform(footerProgress, [0, 1], [80, 0])
  const footerContentOpacity = useTransform(footerProgress, [0, 0.5, 1], [0, 1, 1])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!circleRef.current) return
    const rect = circleRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    
    mouseX.set((e.clientX - centerX) * 0.3)
    mouseY.set((e.clientY - centerY) * 0.3)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div ref={containerRef} className='min-h-[80vh] px-6 lg:px-22 pt-12 pb-4 flex flex-col justify-between'>
        <motion.div 
          ref={contactRef}
          style={{ scale: contactScale, opacity: contactOpacity, y: contactY }}
          className={`${merri.className} flex justify-center items-center py-12 lg:py-20`}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
            <h2 className='text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extralight text-[#1b1b1b] flex flex-wrap justify-center items-center gap-3 lg:gap-4'>
              <motion.span
                style={{ y: word1Y }}
                className="inline-block"
              >
                CONTACT
              </motion.span>
              
              <motion.span 
                ref={circleRef}
                style={{ 
                  rotate: circleRotate,
                  scale: circleScale,
                  x: springX,
                  y: springY
                }}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.95 }}
                className='flex justify-center items-center p-6 lg:p-8 rounded-full bg-[#1b1b1b] text-amber-50 cursor-pointer relative overflow-hidden group'
              >
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-amber-100 to-amber-200"
                  initial={{ scale: 0, opacity: 0 }}
                  whileHover={{ scale: 2, opacity: 0.2 }}
                  transition={{ duration: 0.4 }}
                />
                <ArrowRight className='relative z-10' />
              </motion.span>
              
              <motion.span
                style={{ y: word2Y }}
                className="inline-block"
              >
                US
              </motion.span>
            </h2>
        </motion.div>
        
        <motion.div 
          style={{ y: footerContentY, opacity: footerContentOpacity }}
          className="w-full text-[#1b1b1b]"
        >
            <div className="w-full flex flex-col lg:flex-row justify-between gap-8 lg:gap-10">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  viewport={{ once: false, margin: "-100px" }}
                  className="flex flex-col gap-4"
                >
                  <span className={`${merri.className} text-lg tracking-wide`}>
                      QUICK LINKS
                  </span>

                  <ul className="flex flex-col gap-2 text-sm tracking-wide">
                      {['HOME', 'SERVICES', 'PRODUCTS', 'PORTFOLIO', 'ABOUT'].map((item, i) => (
                        <motion.li 
                          key={item}
                          whileHover={{ x: 5, color: '#1b1b1b99' }}
                          transition={{ duration: 0.2 }}
                          className="cursor-pointer transition"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: false }}
                          style={{ transitionDelay: `${i * 0.05}s` }}
                        >
                          {item}
                        </motion.li>
                      ))}
                  </ul>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  viewport={{ once: false, margin: "-100px" }}
                  className="flex flex-col gap-4 text-left"
                >
                    <span className={`${merri.className} text-lg tracking-wide`}>
                        FOLLOW US
                    </span>

                    <ul className="flex flex-col gap-2 text-sm tracking-wide">
                        {['FACEBOOK', 'INSTAGRAM', 'TWITTER', 'LINKEDIN'].map((item, i) => (
                          <motion.li 
                            key={item}
                            whileHover={{ x: 5, color: '#1b1b1b99' }}
                            transition={{ duration: 0.2 }}
                            className="cursor-pointer transition"
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: false }}
                            style={{ transitionDelay: `${i * 0.05}s` }}
                          >
                            {item}
                          </motion.li>
                        ))}
                    </ul>
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  viewport={{ once: false, margin: "-100px" }}
                  className="flex flex-col gap-4"
                >
                    <span className={`${merri.className} text-lg tracking-wide`}>
                        NEWSLETTER
                    </span>

                    <motion.div 
                      whileFocus={{ borderColor: '#1b1b1b' }}
                      className="flex items-center gap-6 lg:gap-22 border-b border-[#1b1b1b]/30 pb-2"
                    >
                        <input
                          type="email"
                          placeholder="ENTER YOUR EMAIL"
                          className="outline-none text-sm tracking-wide placeholder:text-[#1b1b1b]/50 w-full bg-transparent"
                        />
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: -15 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Send className="cursor-pointer hover:opacity-70 transition" size={18} />
                        </motion.div>
                    </motion.div>
                </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: false }}
              className="w-full mt-12 pt-6 border-t border-[#1b1b1b]/20 text-center text-sm tracking-wide"
            >
                © {new Date().getFullYear()} Your Company Name. All rights reserved.
            </motion.div>
        </motion.div>
    </div>
  )
}

export default Footer