'use client'
import React from 'react'
import Image from 'next/image'
import symbol from '../../../../../../public/frontendImages/symbol.png'
import Link from 'next/link'

function ProductCard({ img, product }) {
    if (!product) {
        return null;
    }
    // console.log(product,"gfgggg")

    const profile = "http://localhost:5000/productImg/"
    return (
        <Link href='/product'>
            <div>
                <div className='relative '>

                    {/* pricebtn */}
                    {/* const myclass = "text-[10px] rounded-[7px] absolute -top-1.5 left-5 textt"
                        const myprice = "text-[10px] lg:text-[12px]" */}

                    <button className=' absolute -top-1.5 left-5 bg-[#01A49E] rounded-[7px] px-4 lg:px-2 py-1 text-white uppercase text-[14px] lg:text-[8px] text-justify '>save
                        <p className='font-medium text-[16px] lg:text-[8px]'>${product.discountPrice}</p>
                    </button>
                    {/* cercile */}
                    {/* const myCircle = "-top-1.5 px-2 py-2" */}
                    <span className=' absolute -top-1.5 right-6 lg:right-0 px-3 py-3 bg-gray-300 rounded-[50%]'></span>


                    <img src={profile + product.thumbnail} alt='dealsphone' className='mt-12 mx-auto ' />

                    {/* product details */}

                </div>
                {/* details */}
                <div className='px-5 py-7 lg:px-3.5 flex flex-col gap-3'>
                    <h1 className='font-bold text-[18px] lg:text-[14px]'> {product.name}</h1>
                    {/* price */}
                    <p className='text-[#01A49E] text-[20px] lg:text-[18px]'>${product.finalPrice}
                        <span className='text-[#666666] text-[18px] lg:text-[14px] line-through'>${product.originalPrice}</span>
                    </p>

                    {/* buttons free shiping */}
                    <div className='flex gap-1 lg:gap-2'>
                        <button className='uppercase p-4 lg:p-2  text-[#01A49E] rounded-md bg-gray-200 text-[16px] lg:text-[10px]'>free shiping</button>
                        <button className='uppercase p-4 lg:p-2 text-[#01A49E] rounded-md bg-gray-200 text-[16px] lg:text-[10px]'>free gift</button>
                    </div>
                    {/* stock */}
                    <div className="flex gap-2.5 items-center font-normal text-[20px] lg:text-[12px] leading-5 capitalize">
                        <Image className="w-5 h-5 lg:w-3 lg:h-3 " src={symbol} alt="check" />In stock
                    </div>



                </div>
            </div>
        </Link>
    )
}

export default ProductCard