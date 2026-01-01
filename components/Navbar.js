import React from 'react'
import Link from 'next/link'
const Navbar = () => {
  return (
    <div className='flex justify-between px-6 bg-gray-500 py-2.5 items-center'>
      <Link href={"/"} className='font-bold text-3xl'><span className='text-white'>U</span><span className='text-green-600'>S</span><span className='text-black'>N</span></Link>
      <div className='flex gap-4 items-center'>
        <Link href={"/"}>Home</Link>
        <Link href={"/shorten"}>Shorten</Link>
        <Link href={"/github"}><button className='bg-red-500 px-2.5 py-1 rounded-lg cursor-pointer'>Github</button></Link>
        <Link href={"/shorten"}><button className='bg-red-500 px-2.5 py-1 rounded-lg cursor-pointer'>Try now</button></Link>
      </div>
    </div>
  )
}

export default Navbar
