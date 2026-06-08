"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Image from "next/image";
import symbol from '../../../../public/frontendImages/symbol.png'
import ProductCard from "./com/productcard/ProductCard";
import minicase from '../../../../public/frontendImages/minicase.png'


// const cards = [
//   { id: 1, title: "Web Development", desc: "Modern websites", color: "bg-blue-500" },
//   { id: 2, title: "App Development", desc: "Mobile applications", color: "bg-purple-500" },
//   { id: 3, title: "UI/UX Design", desc: "Creative design", color: "bg-pink-500" },
//   { id: 4, title: "SEO Services", desc: "Grow your business", color: "bg-green-500" },
// ];

export default function CardSlider({prod10}) {
    return (
        <Swiper
            modules={[Navigation]}
            navigation={true}   // arrows only
            spaceBetween={5}
            slidesPerView={1}
            breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 4 },
            }}
            className="w-full max-w-325 bg-white  "
        >
            {[1, 2, 3,4,5,5,7,8,9].map((card, index) => (
                <SwiperSlide key={index}>
                    <ProductCard img={prod10} />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
