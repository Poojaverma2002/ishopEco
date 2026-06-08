import Product from '@/app/component/admin/Product'
import React from 'react'

export default function page() {
  return (
    <div className='bg-gray-100 px-7 py-9'>
      <div className=' text-gray-400'>
        <h1 className='font-bold text-3xl text-black ]'>Dashboard</h1>
        <p className='text-xl capitalize'>welcome back, Robert</p>
        
      
      </div>
      <div className=' flex mt-7'>
      <Product/>
      </div>
      <div className='flex mt-8 gap-3.5  items-center justify-center'>
        <div className=' w-[50%] p-40 text-center bg-white shadow-sm rounded-2xl'>Chart Section</div>
        <div className=' w-[50%] p-40 bg-white text-center shadow-sm rounded-2xl'>Recent Section</div>
      </div>
    </div>
  )
}
