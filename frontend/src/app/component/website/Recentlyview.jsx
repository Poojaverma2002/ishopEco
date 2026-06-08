"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import symbol from '../../../../public/frontendImages/symbol.png'
import topcatlaptop from '../../../../public/frontendImages/topcatlaptop.png'


// const cards = [
//   { id: 1, title: "Web Development", desc: "Modern websites", color: "bg-blue-500" },
//   { id: 2, title: "App Development", desc: "Mobile applications", color: "bg-purple-500" },
//   { id: 3, title: "UI/UX Design", desc: "Creative design", color: "bg-pink-500" },
//   { id: 4, title: "SEO Services", desc: "Grow your business", color: "bg-green-500" },
// ];

export default function CardSlider({w}) {
    return (
        <div style={{
            maxWidth:w
        }} className={`  mx-auto p-7 rounded-[10px] bg-white mt-2.5 `}>
            <div className="flex justify-between mb-2.5">
                <h1 className="font-bold text-sm md:text-lg leading-5 uppercase">your recently viewed</h1>
                <span className="font-normal text-lg capitalize text-gray-400">view all</span>
            </div>
            <Swiper
                modules={[Navigation]}
                navigation={true}   // arrows only
                spaceBetween={5}
                slidesPerView={1}
                breakpoints={{
                    640: { slidesPerView: 2 },
                    1024: { slidesPerView: 4 },
                }}
                className="w-full "
            >
                {[1, 2, 3, 4, 5, 5, 7, 8, 9].map((card, index) => (
                    <SwiperSlide key={index}>
                        <div key={index} className=' flex  gap-7  items-center'>

                            {/* pricebtn */}
                            {/* const myclass = "text-[10px] rounded-[7px] absolute -top-1.5 left-5 textt"
                        const myprice = "text-[10px] lg:text-[12px]" */}
                            <div className="relative">

                                <button className='hidden lg:block absolute top-3 left-7 bg-[#01A49E] rounded-[7px] px-3 lg:px-1 py-1 text-white uppercase text-[14px] lg:text-[6px] text-justify '>save
                                    <p className='font-medium text-[16px] lg:text-[8px]'>$199.23</p>
                                </button>
                                {/* cercile */}
                                {/* const myCircle = "-top-1.5 px-2 py-2" */}
                                <span className='hidden lg:block absolute top-3 lg:-right-8 px-2 py-2 bg-gray-300 rounded-[50%]'></span>


                                <Image src={topcatlaptop} alt='dealsphone' className='mt-12 mx-7' />
                            </div>

                            {/* product details */}
                            <div className='px-5 lg:px-3.5 flex flex-col gap-3'>
                                <h1 className='font-bold text-[16px] lg:text-[12px]'>Microte Surface 2.0
                                    Laptop</h1>
                                {/* price */}
                                <p className='text-[#01A49E] text-[20px] lg:text-[12px]'>$569.00
                                    <span className='text-[#666666] text-[18px] lg:text-[12px] line-through'>$759.00</span>
                                </p>




                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>

    );
}
