import React from 'react'
import laptop from "../../../../public/frontendImages/laptop.png"
import Image from 'next/image';
import Tabpanel from "../../../../public/frontendImages/Tabpanel.png"
import { CategoryApi } from '@/apicall.js/api';

async function CategoryPopup() {
      const profile = "http://localhost:5000/categoryImg/"

    const categoryRes =  await CategoryApi({limit:5, is_home:true, status:true});
    const category = categoryRes.data;
    return (
        <div className='mt-5 max-w-325 shadow-2xl rounded-2xl  mx-auto flex flex-wrap lg:flex-nowrap justify-between xl:gap-2.5'>
            <div className='lg:order-1 order-2  w-full lg:w-[350px] mt-3 lg:mt-0 lg:block  rounded-2xl p-7'>
                <h1 className='text-2xl font-bold capitalize border-b border-[#ECECEC] '>category
                    <div className="w-20 border-b-2 border-[#BCE3C9] pt-2.5"></div>
                </h1>
                <div className='mt-7 '>
                    {
                        category.map(
                            (data, index) => {
                                return (
                                    <div key={index} className='border border-[#F2F3F4] mb-3.5 rounded-[5px] flex  justify-between p-3'>
                                        <div className='flex gap-3'>
                                            <img src={profile + data.image} width={30} height={10}   alt='laptop' />
                                            <h1>{data.name}</h1>
                                        </div>
                                        <div className=' rounded-[50%] p-1 px-2  bg-[#01A49E78]'> 1

                                        </div>


                                    </div>

                                )
                            }
                        )
                    }


                </div>

            </div>

            {/* img right section */}
            <Image className='lg:w-[700px] lg:order-2 order-1 xl:w-full' src={Tabpanel} alt='tabpannel' />

        </div>
    )
}

export default CategoryPopup;