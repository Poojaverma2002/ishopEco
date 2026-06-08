"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import symbol from '../../../../../public/frontendImages/symbol.png'

import minicase from '../../../../../public/frontendImages/minicase.png'


// const cards = [
//   { id: 1, title: "Web Development", desc: "Modern websites", color: "bg-blue-500" },
//   { id: 2, title: "App Development", desc: "Mobile applications", color: "bg-purple-500" },
//   { id: 3, title: "UI/UX Design", desc: "Creative design", color: "bg-pink-500" },
//   { id: 4, title: "SEO Services", desc: "Grow your business", color: "bg-green-500" },
// ];

export default function CategorySlider({product}) {
              const profile = "http://localhost:5000/productImg/"

    return (
        <Swiper
            modules={[Navigation]}
            navigation={true}   // arrows only
            spaceBetween={5}
            slidesPerView={1}
            breakpoints={{
                400: {slidesPerView:1},
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 2 },
                1280:{slidesPerView:3}
            }}
            // w-[300px] md:w-[700px]  lg:w-[967px]
            className=" bg-white "
        >
            {product.map((card, index) => (
                <SwiperSlide key={index}>
                    <div  className='relative  '>

                        {/* pricebtn */}
                        {/* const myclass = "text-[10px] rounded-[7px] absolute -top-1.5 left-5 textt"
                        const myprice = "text-[10px] lg:text-[12px]" */}

                        <button className=' absolute -top-1.5 left-5 bg-[#01A49E] rounded-[7px] px-4 lg:px-2 py-1 text-white uppercase text-[14px] lg:text-[8px] text-justify '>save
                            <p className='font-medium text-[16px] lg:text-[8px]'>$199.23</p>
                        </button>
                        {/* cercile */}
                        {/* const myCircle = "-top-1.5 px-2 py-2" */}
                        <span className=' absolute -top-1.5 right-6 lg:right-0 px-3 py-3 bg-gray-300 rounded-[50%]'></span>


                        <img  src={profile + card.thumbnail} alt='dealsphone' className='mt-12 mx-auto ' />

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
                            <Image className="w-5 h-5 lg:w-3 lg:h-3 " src={symbol} alt="check"/>In stock
                        </div>

                        
                        
                    </div>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
