import React from 'react'
import { CiSearch } from "react-icons/ci";
import { LuBell } from "react-icons/lu";



function Header() {
  return (
    <header className=' h-18 p-4 bg-white flex justify-between items-center shadow-sm px-6 '>
      {/* input */}
      <div className='flex items-center gap-3 w-80 px-4 py-2.5 bg-gray-100 rounded-xl'>
        <CiSearch className='text-gray-400 text-2xl' />

        <input  type="text" placeholder='Search....' className=' w-full bg-transparent text-sm border-none outline-none' />
      </div>
      {/* profile */}
      <div className='flex items-center gap-6'>
        <div className='flex items-center relative'>
        <LuBell className='text-2xl text-gray-600' />
        <div className='w-2 h-2 bg-[#ff7b00] rounded-full absolute -top-1 -right-1 '></div>
        </div>
        <div className='flex items-center cursor-pointer gap-3'>
          <div className="bg-[#ff7b00] px-4 py-2 font-semibold flex items-center justify-center rounded-[50%] text-white">R</div>
          <div className='font-bold text-sm'>Robert
            <h4 className='text-xs text-gray-400'>Admin</h4>
          </div>
          
        </div>



      </div>
    </header>
  )
}

export default Header