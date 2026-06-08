'use client'
import React, { useEffect, useState } from 'react'
import CardSlider from './Card'
import prod10 from '../../../../public/frontendImages/prod10.png'
import minicase from '../../../../public/frontendImages/minicase.png'
import CategorySlider from './com/CategorySlider'
import { getProduct } from '@/apicall.js/api'
import Slider from 'react-slick'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
// import symbol from '../../../../../public/frontendImages/symbol.png'
import symbol from '../../../../public/frontendImages/symbol.png'



function BestSeller() {
    const profile = "http://localhost:5000/productImg/"
    const [product, setProduct] = useState([]);
    const [isActive, setIsActive] = useState(1)
    const seller = [
        {
            id: 1,
            name: "best seller"
        },
        {
            id: 2,
            name: "new in"
        },
        {
            id: 3,
            name: "popular"
        }
    ]
    const settings = {
        dots: true,
        arrows: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 3 } },
            { breakpoint: 768, settings: { slidesToShow: 3 } },
            { breakpoint: 480, settings: { slidesToShow: 2 } },
        ],
    };
    useEffect(() => {
        const productData = async () => {
            const proData = await getProduct();
            const proDataRes = await proData.data;
            setProduct(proDataRes)
        }
        productData();

    }, [])
    console.log(product, "productfdifdjf")
    return (
        <div className='max-w-325 mx-auto   '>
            <div className='bg-white'>
                <div className='flex justify-between p-6'>
                    <div className='uppercase flex gap-3 lg:gap-10 font-semibold text-[12px] lg:text-[18px] leading-7'>
                        {
                            seller.map(
                                (sel, index) => {
                                    const isOpen = isActive === sel.id
                                    return (
                                        <div key={index}>
                                            <h1 key={index} onClick={() => { setIsActive(sel.id) }} className={`${isOpen ? "text-black" : "text-gray-600"} cursor-pointer`}>{sel.name}</h1>
                                            <Slider {...settings}>

                                                {
                                                    product.map(
                                                        (card, index) => {
                                                            return (

                                                                <div key={index} className='relative  '>

                                                                    {/* pricebtn */}
                                                                    {/* const myclass = "text-[10px] rounded-[7px] absolute -top-1.5 left-5 textt"
                                                                                        const myprice = "text-[10px] lg:text-[12px]" */}

                                                                    <button className=' absolute -top-1.5 left-5 bg-[#01A49E] rounded-[7px] px-4 lg:px-2 py-1 text-white uppercase text-[14px] lg:text-[8px] text-justify '>save
                                                                        <p className='font-medium text-[16px] lg:text-[8px]'>$199.23</p>
                                                                    </button>
                                                                    {/* cercile */}
                                                                    {/* const myCircle = "-top-1.5 px-2 py-2" */}
                                                                    <span className=' absolute -top-1.5 right-6 lg:right-0 px-3 py-3 bg-gray-300 rounded-[50%]'></span>


                                                                    <img src={profile + card.thumbnail} alt='dealsphone' className='mt-12 mx-auto ' />

                                                                    {/* product details */}
                                                                    <div className='px-5  py-7 lg:px-3.5 flex flex-col gap-3'>
                                                                        <h1 className='font-bold text-[18px] lg:text-[14px]'>{card.name}</h1>
                                                                        {/* price */}
                                                                        <p className='text-[#01A49E] text-[20px] lg:text-[18px]'>${card.finalPrice}
                                                                            <span className='text-[#666666] text-[18px] lg:text-[14px] line-through'>${card.originalPrice}</span>
                                                                        </p>

                                                                        {/* buttons free shiping */}
                                                                        <div className='flex gap-1 lg:gap-2'>
                                                                            <button className='uppercase p-2 lg:p-2  text-[#01A49E] rounded-md bg-gray-200 text-[16px] lg:text-[10px]'>free shiping</button>
                                                                            <button className='uppercase p-4 lg:p-2 text-[#01A49E] rounded-md bg-gray-200 text-[16px] lg:text-[10px]'>free gift</button>
                                                                        </div>
                                                                        {/* stock */}
                                                                        <div className="flex gap-2.5 items-center font-normal text-[20px] lg:text-[12px] leading-5 capitalize">
                                                                            <img className="w-5 h-5 lg:w-3 lg:h-3 " src={symbol} alt="check" />In stock
                                                                        </div>



                                                                    </div>
                                                                </div>
                                                            )
                                                        }
                                                    )
                                                }
                                            </Slider>

                                        </div>

                                    )
                                }
                            )
                        }
                    </div>

                    <div className='capitalize text-gray-500 leading-5 font-normal text-[13px]'>view all</div>
                </div>
            </div>
            {

                seller.map(
                    (sel, index) => {
                        const isOpen = isActive === sel.id
                        return (
                            <div key={index}>                            {
                                isOpen && (
                                    <CardSlider key={index} prod10={minicase} />

                                )
                            }
                            </div>


                        )
                    }
                )

            }




        </div>
    )
}

export default BestSeller