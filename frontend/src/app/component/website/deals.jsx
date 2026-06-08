import React from 'react'
import Image from 'next/image'
import dealsphone1 from '../../../../public/frontendImages/dealsphone1.png'
import dealsphone from "./../../../../public/frontendImages/dealsphone.png"
import dealingphone from '../../../../public/frontendImages/dealingphone.png'


function Deals() {
    return (
        <div className='max-w-325 mb-4 mx-auto  mt- mb-0 flex justify-between sm:flex-wrap lg:flex-nowrap'>
            <div className='w-full sm:w-full  lg:w-[971px] shadow-2xl  rounded-b-2xl'>
                <div className='bg-[#01A49E] w-full mx-auto  rounded-t-lg p-5 uppercase font-bold text-white text-[18px]'>Deals of The Day</div>
                {/* SellPhone Product */}
                <div className='flex w-full mx-auto  px-4 py-16 flex-wrap p-3'>
                    <div className=' mx-auto lg:w-3/6  flex'>
                        <div className=' mx-auto'>
                            {
                                [1, 2, 3, 4].map(
                                    (deals, index) => {
                                        return (
                                            <Image key={index} src={dealsphone} alt='phone' className='mb-6' />
                                        )


                                    }
                                )
                            }

                        </div>
                        <div className='relative'>

                            {/* pricebtn */}

                            <button className=' absolute top-4 left-5 bg-[#01A49E] rounded-[10px] px-3 py-1 text-white uppercase text-[12px] lg:text-[15px] text-justify '>save
                                <p className='font-medium text-[14px] lg:text-[18px]'>$199.23</p>
                            </button>
                            {/* cercile */}
                            <span className=' absolute top-4 right-0 px-5 py-5 bg-gray-300 rounded-[50%]'></span>


                            <Image src={dealsphone1} alt='dealsphone' className='mt-12' />
                        </div>
                    </div>
                    {/* product details */}
                    <div className='sm:w-full mx-auto lg:w-3/6  px-3.5 flex flex-col gap-5'>
                        <h1 className='font-bold text-[16px] lg:text-[18px]'>Xioma Redmi Note 11 Pro 256GB 2023, Black
                            
                            Smartphone</h1>
                        <p className='text-[#01A49E] text-[22px]'>$569.00
                            <span className='text-[#666666] text-[16px] line-through'>$759.00</span>
                        </p>
                        <ul className='list-disc marker:text-gray-500 px-4'>
                            {
                                [1, 2, 3].map(
                                    (li,index) => {
                                        return (
                                            <li key={index} className='font-normal text-[16px] leading-5 '> Intel LGA 1700 Socket: Supports 13th & 12th Gen Intel Core</li>
                                        )
                                    }
                                )
                            }
                        </ul>
                        {/* buttons free shiping */}
                        <div className='flex gap-1'>
                            <button className='uppercase p-2 text-[#01A49E] rounded-md bg-gray-200 text-[14px] lg:text-[16px]'>free shiping</button>
                            <button className='uppercase p-2 text-[#01A49E] rounded-md bg-gray-200 text-[14px] lg:text-[16px]'>free gift</button>
                        </div>

                        {/* hours */}
                        <div className='flex  gap-8 flex-wrap '>
                            <div className='font-normal  sm:w-full lg:w-72 sm:text-[16px] lg:text-[18px]  text-black leading-5'>hurry up! Promotion will expires in
                                
                            </div>
                            <div className='flex gap-4'>
                            {
                                [1, 2, 3, 4].map(
                                    (days, index) => {
                                        return (
                                            <div key={index} className='bg-[#EBEDF3] p-2 rounded-md font-bold text-[20px]'>
                                                162 <p className='text-gray-400 text-[16px]'>Days</p>

                                            </div>
                                        )
                                    }
                                )
                            }
                            </div>

                        </div>
                        {/* hr use */}
                        <hr  className='text-gray-500 '/>
                        {/* <div className='h-2 bg-gray-400 rounded-2xl '></div> */}
                        <input type="range" name="" id="" className=''/>
                        <p className='text-gray-500'>sold:
                            <span className='font-bold text-black mx-1'>26/75</span>
                        </p>
                    </div>
                </div>
            </div>
            {/*  product images */}
            <div className='max-w-[296px] w-[296px] hidden lg:flex   flex-col justify-between'>
                {
                    [1, 2, 3].map(
                        (otheimg, index) => {
                            return (
                                <Image key={index} src={dealingphone} alt='dealingphone' className=' h-[225px]' />
                            )
                        }
                    )
                }

            </div>

        </div>
    )
}

export default Deals