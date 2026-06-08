import ProductCard from '@/app/component/website/com/productcard/ProductCard'
import React from 'react'
import samsang from "../../../../public/frontendImages/product/samsang.jpg"
import Image from 'next/image'
import greencheck from '../../../../public/frontendImages/product/greencheck.png'
import Link from 'next/link'
function page() {
    return (
        <div className='max-w-340 mx-auto bg-white rounded-[10px] mb-28 mt-7 gap-y-3.5 xl:gap-y-0 p-8 flex flex-wrap  justify-between  '>
            {
                [1, 2, 3].map(
                    (data, index) => {
                        return (

                            <div key={index} className='w-full xl:w-208 relative  bg-[#FAFAFA] rounded-[10px] p-4 flex gap-5 mb-3 '>

                                {/* posion btn circle */}

                                <div className='flex gap-3.5 lg:gap-7 xl:gap-3.5 flex-wrap'>
                                    <button className=' absolute top-2.5 left-5 bg-[#01A49E] rounded-[7px] px-4 lg:px-2 py-1 text-white uppercase text-[14px] lg:text-[8px] text-justify '>save
                                        <p className='font-medium text-[16px] lg:text-[8px]'>$199.23</p>
                                    </button>
                                    {/* cercile */}
                                    {/* const myCircle = "-top-1.5 px-2 py-2" */}
                                    <span className=' absolute top-2.5 right-6 lg:right-10 px-3 py-3 bg-gray-300 rounded-[50%]'></span>

                                    <span className=' absolute top-2.5 right-6 lg:right-3 px-3 py-3 bg-red-200 rounded-[50%]'></span>
                                    <Image src={samsang} alt='samsung' className='w-55 h-62.5 mx-auto' />
                                    {/* product details */}
                                    <div className='flex flex-col gap-4'>
                                        <p className='font-normal text-sm text-gray-500 text-center'>(152)</p>
                                        <h1 className='font-bold text-[16px] capitalize'>SROK Smart Phone 128GB, Oled Retina</h1>
                                        <p className='font-semibold text-lg leading-5 text-[#F1352B]'>$579.00</p>
                                        <div className='border border-gray-400 flex justify-between px-2  items-center w-32.25 rounded-[10px]'>
                                            <button className='text-3xl font-extralight'>-</button>
                                            <button>1</button>
                                            <button>+</button>
                                        </div>
                                        {/* btn free shiping */}
                                        <div className='flex gap-1.5'>
                                            <button className='text-[#1ABA1A] text-sm font-normal capitalize bg-gray-300 px-2.5 py-1 rounded-md'> free shiping</button>
                                            <button className='text-[#F1352B] bg-red-100 text-sm font-normal capitalize  px-2.5 py-1 rounded-md'> free shiping</button>
                                        </div>
                                        <div className='flex gap-1.5 items-center'>
                                            <Image src={greencheck} alt='check' />
                                            <p className='capitalize text-sm '>in stock</p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        )

                    }
                )
            }


            {/* order details */}
            <div className='border border-green-600 p-7 w-full xl:w-95 rounded-[10px]'>
                <p className='font-bold text-[16px] leading-6 capitalize mb-5 text-[#666666]'>Order Summary</p>
                <div className='flex justify-between border-b pb-3.5 mb-4'>
                    <p className='font-normal text-sm leading-5 capitalize'>Sub Total:</p>
                    <p className='font-bold text-sm leading-5'>$1,000.00</p>
                </div>

                <div className='flex justify-between border-b pb-3.5 mb-4'>
                    <p className='font-normal text-sm leading-5 capitalize'>Sub Total:</p>
                    <p className='font-bold text-sm leading-5'>$1,000.00</p>
                </div>


                <div className='flex justify-between border-b pb-3.5 mb-4'>
                    <p className='font-normal text-sm leading-5 capitalize'>Shpping estimate:</p>
                    <p className='font-bold text-sm leading-5'>$1,000.00</p>
                </div>

                <div className='flex justify-between  pb-3.5 mb-4'>
                    <p className='font-bold text-sm leading-5 uppercase'>Order total:</p>
                    <p className='font-bold text-sm leading-5'>$1,000.00</p>
                </div>
                <Link href="/checkout">
                <button className='bg-[#01A49E] cursor-pointer font-medium text-[12px] uppercase w-38.5 rounded-[10px] p-4 text-white '>checkout</button>
                </Link>



            </div>

        </div>
    )
}

export default page