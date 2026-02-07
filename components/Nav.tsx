// "use client"
// import Image from 'next/image'
// import React, { useState, useEffect } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { Menu, X } from 'lucide-react'

// const Nav = () => {
//   const [isOpen, setIsOpen] = useState(false)
//   const [scrolled, setScrolled] = useState(false)

//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 50)
//     }
//     window.addEventListener('scroll', handleScroll)
//     return () => window.removeEventListener('scroll', handleScroll)
//   }, [])

//   const navItems = ['HOME', 'SERVICES', 'PRODUCTS', 'PORTFOLIO', 'ABOUT']

//   const menuVariants = {
//     closed: {
//       opacity: 0,
//       x: '100%',
//       transition: {
//         duration: 0.3,
//         ease: 'easeInOut'
//       }
//     },
//     open: {
//       opacity: 1,
//       x: 0,
//       transition: {
//         duration: 0.4,
//         ease: 'easeOut'
//       }
//     }
//   }

//   const itemVariants = {
//     closed: { opacity: 0, x: 20 },
//     open: (i: number) => ({
//       opacity: 1,
//       x: 0,
//       transition: {
//         delay: i * 0.1,
//         duration: 0.3
//       }
//     })
//   }

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -100, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.6, ease: 'easeOut' }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
//           scrolled 
//             ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' 
//             : 'bg-transparent py-6'
//         }`}
//       >
//         <div className='max-w-7xl mx-auto px-6 lg:px-12'>
//           <ul className='hidden lg:flex text-black text-base xl:text-lg items-center justify-center gap-8 xl:gap-12'>
//             {navItems.slice(0, 3).map((item, i) => (
//               <motion.li
//                 key={item}
//                 whileHover={{ y: -2 }}
//                 transition={{ duration: 0.2 }}
//                 className='cursor-pointer relative group'
//               >
//                 <span className='relative z-10'>{item}</span>
//                 <motion.div
//                   className='absolute bottom-0 left-0 h-0.5 bg-[#1b1b1b]'
//                   initial={{ width: 0 }}
//                   whileHover={{ width: '100%' }}
//                   transition={{ duration: 0.3 }}
//                 />
//               </motion.li>
//             ))}

//             <motion.li
//               whileHover={{ scale: 1.05, rotate: 5 }}
//               transition={{ duration: 0.3 }}
//               className='cursor-pointer mx-4'
//             >
//               <Image 
//                 src="/logo-2.png" 
//                 width={100} 
//                 height={100} 
//                 alt='logo'
//                 className='w-20 xl:w-28 h-auto'
//               />
//             </motion.li>

//             {navItems.slice(3).map((item, i) => (
//               <motion.li
//                 key={item}
//                 whileHover={{ y: -2 }}
//                 transition={{ duration: 0.2 }}
//                 className='cursor-pointer relative group'
//               >
//                 <span className='relative z-10'>{item}</span>
//                 <motion.div
//                   className='absolute bottom-0 left-0 h-0.5 bg-[#1b1b1b]'
//                   initial={{ width: 0 }}
//                   whileHover={{ width: '100%' }}
//                   transition={{ duration: 0.3 }}
//                 />
//               </motion.li>
//             ))}

//             <motion.li
//               whileHover={{ scale: 1.05 }}
//               whileTap={{ scale: 0.95 }}
//             >
//               <button className='cursor-pointer py-2 xl:py-3 px-6 xl:px-8 rounded-full bg-[#1b1b1b] text-white text-sm xl:text-base hover:bg-[#2d2d2d] transition-colors duration-300 shadow-lg hover:shadow-xl'>
//                 CONTACT US
//               </button>
//             </motion.li>
//           </ul>

//           <div className='lg:hidden flex items-center justify-between'>
//             <motion.div
//               whileHover={{ scale: 1.05 }}
//               transition={{ duration: 0.3 }}
//             >
//               <Image 
//                 src="/logo-2.png" 
//                 width={80} 
//                 height={80} 
//                 alt='logo'
//                 className='w-16 sm:w-20 h-auto'
//               />
//             </motion.div>

//             <motion.button
//               whileTap={{ scale: 0.9 }}
//               onClick={() => setIsOpen(!isOpen)}
//               className='p-2 rounded-lg hover:bg-black/5 transition-colors z-999 text-[#1b1b1b]'
//               aria-label='Toggle menu'
//             >
//               {isOpen ? <X size={28} /> : <Menu size={28} />}
//             </motion.button>
//           </div>
//         </div>
//       </motion.nav>

//       <AnimatePresence>
//         {isOpen && (
//           <>
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               transition={{ duration: 0.3 }}
//               className='fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden'
//               onClick={() => setIsOpen(false)}
//             />

//             <motion.div
//               variants={menuVariants}
//               initial="closed"
//               animate="open"
//               exit="closed"
//               className='fixed top-0 right-0 bottom-0 w-[80%] sm:w-[60%] md:w-[50%] bg-white shadow-2xl z-50 lg:hidden overflow-y-auto'
//             >
//               <div className='p-8 pt-24'>
//                 <ul className='flex flex-col gap-6'>
//                   {navItems.map((item, i) => (
//                     <motion.li
//                       key={item}
//                       custom={i}
//                       variants={itemVariants}
//                       initial="closed"
//                       animate="open"
//                       className='cursor-pointer text-2xl sm:text-3xl font-light text-[#1b1b1b] hover:text-[#1b1b1b]/70 transition-colors border-b border-[#1b1b1b]/10 pb-4'
//                       onClick={() => setIsOpen(false)}
//                     >
//                       {item}
//                     </motion.li>
//                   ))}

//                   <motion.li
//                     custom={navItems.length}
//                     variants={itemVariants}
//                     initial="closed"
//                     animate="open"
//                     className='mt-4'
//                   >
//                     <motion.button
//                       whileTap={{ scale: 0.95 }}
//                       className='w-full py-4 px-8 rounded-full bg-[#1b1b1b] text-white text-lg font-light shadow-lg'
//                       onClick={() => setIsOpen(false)}
//                     >
//                       CONTACT US
//                     </motion.button>
//                   </motion.li>
//                 </ul>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>

//       {/* Spacer to prevent content from hiding under fixed nav */}
//       <div className={`${scrolled ? 'h-20 lg:h-24' : 'h-24 lg:h-32'} transition-all duration-300`} />
//     </>
//   )
// }

// export default Nav


"use client"
import Image from 'next/image'
import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = ['HOME', 'SERVICES', 'PRODUCTS', 'PORTFOLIO', 'ABOUT']

  const menuVariants = {
    closed: {
      opacity: 0,
      x: '100%',
      transition: {
        duration: 0.3,
        ease: 'easeInOut'
      }
    },
    open: {
      opacity: 1,
      x: 0,
      transition: {
        duration: 0.4,
        ease: 'easeOut'
      }
    }
  }

  const itemVariants = {
    closed: { opacity: 0, x: 20 },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.3
      }
    })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg py-3' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className='max-w-7xl mx-auto px-6 lg:px-12'>
          <ul className='hidden lg:flex text-black text-base xl:text-lg items-center justify-center gap-8 xl:gap-12'>
            {navItems.slice(0, 3).map((item, i) => (
              <motion.li
                key={item}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className='cursor-pointer relative group'
              >
                <span className='relative z-10'>{item}</span>
                <motion.div
                  className='absolute bottom-0 left-0 h-0.5 bg-[#1b1b1b]'
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.li>
            ))}

            <motion.li
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ duration: 0.3 }}
              className='cursor-pointer mx-4'
            >
              <Image 
                src="/logo-2.png" 
                width={100} 
                height={100} 
                alt='logo'
                className='w-20 xl:w-28 h-auto'
              />
            </motion.li>

            {navItems.slice(3).map((item, i) => (
              <motion.li
                key={item}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className='cursor-pointer relative group'
              >
                <span className='relative z-10'>{item}</span>
                <motion.div
                  className='absolute bottom-0 left-0 h-0.5 bg-[#1b1b1b]'
                  initial={{ width: 0 }}
                  whileHover={{ width: '100%' }}
                  transition={{ duration: 0.3 }}
                />
              </motion.li>
            ))}

            <motion.li
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className='cursor-pointer py-2 xl:py-3 px-6 xl:px-8 rounded-full bg-[#1b1b1b] text-white text-sm xl:text-base hover:bg-[#2d2d2d] transition-colors duration-300 shadow-lg hover:shadow-xl'>
                CONTACT US
              </button>
            </motion.li>
          </ul>

          <div className='lg:hidden flex items-center justify-between'>
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.3 }}
            >
              <Image 
                src="/logo-2.png" 
                width={80} 
                height={80} 
                alt='logo'
                className='w-16 sm:w-20 h-auto'
              />
            </motion.div>

            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className='p-2 rounded-lg hover:bg-black/5 transition-colors relative z-60 text-[#1b1b1b]'
              aria-label='Toggle menu'
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </motion.button>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className='fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden'
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              className='fixed top-0 right-0 bottom-0 w-[80%] sm:w-[60%] md:w-[50%] bg-white shadow-2xl z-50 lg:hidden overflow-y-auto'
            >
              {/* Close button inside menu */}
              <div className='absolute top-6 right-6'>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setIsOpen(false)}
                  className='p-2 rounded-lg hover:bg-black/5 transition-colors text-[#1b1b1b]'
                  aria-label='Close menu'
                >
                  <X size={28} />
                </motion.button>
              </div>

              <div className='p-8 pt-24'>
                <ul className='flex flex-col gap-6'>
                  {navItems.map((item, i) => (
                    <motion.li
                      key={item}
                      custom={i}
                      variants={itemVariants}
                      initial="closed"
                      animate="open"
                      className='cursor-pointer text-2xl sm:text-3xl font-light text-[#1b1b1b] hover:text-[#1b1b1b]/70 transition-colors border-b border-[#1b1b1b]/10 pb-4'
                      onClick={() => setIsOpen(false)}
                    >
                      {item}
                    </motion.li>
                  ))}

                  <motion.li
                    custom={navItems.length}
                    variants={itemVariants}
                    initial="closed"
                    animate="open"
                    className='mt-4'
                  >
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      className='w-full py-4 px-8 rounded-full bg-[#1b1b1b] text-white text-lg font-light shadow-lg'
                      onClick={() => setIsOpen(false)}
                    >
                      CONTACT US
                    </motion.button>
                  </motion.li>
                </ul>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Spacer to prevent content from hiding under fixed nav */}
      <div className={`${scrolled ? 'h-20 lg:h-24' : 'h-24 lg:h-32'} transition-all duration-300`} />
    </>
  )
}

export default Nav