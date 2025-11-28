import React from 'react'
import { assets } from '../assets/assets'

const Sidebar = () => {
  return (
    <div className='lg:w-[15%] h-full p-2 flex flex-col gap-2 text-white'>
      <div className='flex flex-col bg-[#121212] h-[15%] rounded justify-around'>
        <div className='flex items-center gap-3 pl-8 cursor-pointer'>
          <img className='w-6' src={assets.home_icon} alt="" />
          <p className='font-bold'>Home</p>
        </div>
        <div className='flex items-center gap-3 pl-8 cursor-pointer mt-4'>
          <img className='w-6' src={assets.search_icon} alt="" />
          <p className='font-bold'>Search</p>
        </div>
      </div>
      <div className='bg-[#121212] rounded'>
        <div className='flex p-4 items-center justify-between'>
          <div className='flex items-center gap-3'>
            <img className='w-6' src={assets.stack_icon} alt="" />
            <p className='font-semibold'>Your Library</p>
          </div>
          <div className='flex items-center gap-3'>
            <img className='w-5' src={assets.plus_icon} alt="" />
            <img className='w-5' src={assets.arrow_icon} alt="" />
          </div>
        </div>
      </div>
      <div className='p-4 bg-[#242424] m-2 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4'>
        <h3>Create your first playlist</h3>
        <p className='font-light'>it's easy we will help you</p>
        <button className='px-4 py-1 bg-white text-[15px] text-black rounded-full'>Create playlist</button>
      </div>
      <div className='p-4 bg-[#242424] m-2 mt-1 rounded font-semibold flex flex-col items-start justify-start gap-1 pl-4'>
        <h3>Let's find some podcast to follow</h3>
        <p className='font-light'>We will keep you updated on new episodes</p>
        <button className='px-4 py-1 bg-white text-[15px] text-black rounded-full '>Browse podcast</button>
      </div>
    </div>
  )
}

export default Sidebar
