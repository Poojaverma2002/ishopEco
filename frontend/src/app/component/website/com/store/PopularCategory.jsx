import React from 'react'
import iphone from '../../../../../../public/frontendImages/iphone.png'
import Image from 'next/image'
import { CategoryApi } from '@/apicall.js/api';

async function PopularCategory() {
          const profile = "http://localhost:5000/categoryImg/"

    const categoryRes =  await CategoryApi({limit:10, is_best:true, status:true});
    const category = categoryRes.data;
  return (
    <div className='m-5 grid gap-3  grid-cols-2 md:grid-cols-3 lg:grid-cols-5 '>
                        {
                            category.map(
                                (data,index) => {
                                    return (
                                        <div key={index} className='flex items-center gap-7 mt-2.5 '>
                                            <div>
                                                <h1 className='font-bold text:-[12px] lg:text-[14px] leading-4'>{data.name}</h1>
                                                <span className='font-normal text-[10px] lg:text-[12px] text-[#666666] leading-4'>74 items</span>
                                            </div>
                                            <img src={profile+data.image} className='w-16 h-16' alt='ophone' />
                                        </div>
                                    )
                                }
                            )
                        }
    
                    </div>
  )
}

export default PopularCategory