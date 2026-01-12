import React from 'react'

const Footer = () => {
  return (
    <div className='bg-slate-800 text-white text-center p-4 mt-8 flex justify-center items-center gap-2 fixed bottom-0 left-0 w-full z-20'>
        <div className="logo font-black text-white text-2xl">
          <span className='text-green-700'>&lt;</span>
          Pass
          <span className='text-green-700'>OP/&gt;</span>
        </div>
        <p className='text-sm'>&copy; 2024 PassOP. All rights reserved.</p>
    </div>
  )
}

export default Footer
