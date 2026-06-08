"use client"
import { useEffect, useState } from 'react'
import digitek from "../../../../public/frontendImages/digitek.png"
import Image from 'next/image'
// import speaker from '../../../../public/frontendImages/speaker.png'
import topcatlaptop from '../../../../public/frontendImages/topcatlaptop.png'
import Slider from 'react-slick'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { CategoryApi, getBrand } from '@/apicall.js/api'


function CategoryBrand() {
              const profile = "http://localhost:5000/brandImg/"
              const catProfile = "http://localhost:5000/categoryImg/"


    const [brand, setBrand] =  useState([]);
    const [cat, setCat] = useState([]);
    useEffect(()=>{
        const getBrandData = async()=>{
            const featureBrand =await getBrand();
            const brandRes =await featureBrand.data;
            setBrand(brandRes);
        }
        const getCategoryData =  async()=>{
            const topcat = await CategoryApi();
            const topCatData= await topcat.data;
            setCat(topCatData);
        }
        getBrandData();
        getCategoryData();
    

    },[])
    
    // console.log(brand,"featurebrandkluh")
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
  return (
    <div className='max-w-325   mb-4  mx-auto mt-3.5 flex flex-wrap gap-y-3 gap-2  justify-between'>
        {/* feature brand */}
        <div className='max-w-full  w-full lg:w-[490px] xl:w-[620px] 2xl:w-[630px] bg-white px-4 rounded-[10px] py-5 shadow-2xl'>
            <div className='flex justify-between'>
            <h1 className='uppercase font-bold text-[18px]'>feature brands</h1>
            <span className='capitalize font-normal text-[#666666] text-[13px]'>view all</span>
            </div>
            <div className='py-8 px-3.5 grid  grid-cols-3 md:grid-cols-4 lg:grid-cols-5  gap-y-8'>
                {
                    brand.map(
                        (data,index)=>{
                            return(
                                <img key={index} src={profile + data.image} alt='digitek' className='mx-auto w-10 h-10' />

                            )
                        }
                    )
                }
                
                
            </div>
        </div>

        {/* right section top categories */}
        <div className='max-w-full w-full lg:w-[490px] xl:w-[620px] 2xl:w-[630px] bg-white px-4 rounded-[10px] py-5 shadow-2xl'>
            <div className='flex justify-between'>
            <h1 className='uppercase font-bold text-[18px]'>top categories</h1>
            <span className='capitalize font-normal text-[#666666] text-[13px]'>view all</span>
            </div>
            <div className='py-8 px-3.5 grid grid-cols-1  '>
                <Slider {...settings}>
                
                {
                    cat.map(
                        (data,index)=>{
                            return(
                                
                                <div key={index} className='flex flex-col items-center mb-8 mx-auto'>
                                    <img src={catProfile + data.image} alt='catlaptop'
                                     className='w-20 h-20 mx-auto mb-3.5' />
                                    <h2 className='text-center'>{data.name}</h2>
                                </div>
                            )
                        }
                    )
                }
                </Slider>
                
                
            </div>
        </div>
    </div>
  )
}

export  {CategoryBrand}