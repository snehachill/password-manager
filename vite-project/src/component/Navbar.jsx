import React, { useState } from 'react'

const Navbar = () => {
  const [open, setOpen] = useState(false)
  return (
    <nav className='bg-slate-800 text-white'>
      <div className='md:container mx-auto flex justify-between items-center px-4 py-4'>
        <div className="logo font-black text-white text-2xl">
          <span className='text-green-700'>&lt;</span>
          Pass
          <span className='text-green-700'>OP/&gt;</span>
        </div>

        <button
          aria-label='Toggle menu'
          className='md:hidden p-2 rounded-md hover:bg-slate-700'
          onClick={() => setOpen(o => !o)}
        >
          <svg className='w-6 h-6' fill='none' stroke='currentColor' viewBox='0 0 24 24' xmlns='http://www.w3.org/2000/svg'>
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d={open ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'} />
          </svg>
        </button>

        <ul className={`flex-col md:flex md:flex-row md:items-center md:gap-6 absolute md:static right-4 top-16 md:top-auto bg-slate-800 md:bg-transparent w-11/12 md:w-auto p-4 md:p-0 rounded-md md:rounded-none transition-transform ${open ? 'translate-y-0' : 'translate-y-[-10px] opacity-0 md:opacity-100'} md:opacity-100 ${open ? 'block' : 'hidden md:block'}`}>
          <li className='py-2 md:py-0'>
            <a className='hover:font-bold block' href='/'>Home</a>
          </li>
          <li className='py-2 md:py-0'>
            <a className='hover:font-bold block' href='#'>About</a>
          </li>
          <li className='py-2 md:py-0'>
            <a className='hover:font-bold block' href='#'>Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default 

Navbar