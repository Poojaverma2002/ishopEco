import React from 'react'
import headphone from '../../../../public/frontendImages/topcell/headphone.png'
import redmicellBanner from '../../../../public/frontendImages/topcell/redmicellBanner.png'
import PopularCategory from '@/app/component/website/com/store/PopularCategory'
import Image from 'next/image'
import cameraBanner from '../../../../public/frontendImages/topcell/camerabanner.png'
import CardSlider from '@/app/component/website/Card'
import minicase from '../../../../public/frontendImages/minicase.png'
import CategorySlider from '@/app/component/website/com/CategorySlider'
import symbol from '../../../../public/frontendImages/symbol.png'
import ProductCard from '@/app/component/website/com/productcard/ProductCard'
import samsang from '../../../../public/frontendImages/product/samsang.jpg'
import { CategoryApi, getBrand, getColor, getProduct } from '@/apicall.js/api'
import Link from 'next/link'
import FileterCategory from '@/app/component/website/com/FileterCategory/FileterCategory'



async function page({ params }) {
  const slug = await params.slug;


  const [categoryRes, colorRes, brandRes, productRes] = await Promise.all([
    CategoryApi({ status: true }),
    getColor({ status: true }),
    getBrand({ status: true,  }),
    getProduct({ status: true, category_slug: slug, brand_slug:slug }),
  ])
  const category = categoryRes.data
  const color = colorRes.data
  const brand = brandRes.data
  const product = productRes.data
  // console.log(product,"product topcelltablate")
  // console.log(brand,"brand")

  return (
    <div className='max-w-340  mx-auto mb-28'>
      <div className='capitalize font-bold text-sm flex  gap-2 p-4 lg:p-7  bg-white rounded-[15px] mt-4 mb-4 text-gray-500 '>
        <h1>home /</h1>
        <h1>shop /</h1>
        <h1>top cell phone and tablate</h1>
      </div>
      {/* headphone banner */}
      <div className='p-7 bg-white'>
        <h1 className='font-bold text-lg leading-5 uppercase'>top cell phones & tablets</h1>
        <div className='py-7  flex gap-3 justify-between '>
          {/* banner */}

          <div
            className="w-full hidden md:block  xl:w-216  h-77.5 bg-cover rounded-[10px] py-10 px-14 text-white "
            style={{
              backgroundImage: `url(${headphone.src})`,
            }}
          >
            <h1 className='font-bold text-3xl leading-9'>Noise Cancelling
              <span className='block font-light text-3xl leading-9'>Headphone</span>
            </h1>
            <div className='py-5 px-6 w-50 font-normal text-[12px] text-white  leading-4'>
              <p>Boso Over-Ear Headphone Wifi, Voice Assistant, Low latency game mde</p>
            </div>
            {/* btn */}
            <button className='font-medium text-[12px] leading-4 bg-white text-black px-4 py-2 uppercase rounded-[10px] mt-3.5'> buy now</button>


          </div>
          {/* rigth banner */}
          <div className=' w-full md:w-107 h-77.5  md:hidden xl:flex justify-between  rounded-[10px] py-5 px-6'
            style={{
              background: `url(${redmicellBanner.src})`,
              backgroundRepeat: 'no-repeat',
              backgroundSize: 'cover'
            }}>
            <div>
              <h1 className='font-medium text-2xl leading-7'>redmi note 12

                <span className='block font-medium  text-2xl leading-7'>Pro+ 5g</span>
              </h1>
              <div className='py-2.5 w-50 font-normal text-[12px] text-[#666666]  leading-4'>
                <p>Rise to the challenge</p>
              </div>
            </div>
            {/* btn */}
            <button className='font-medium text-[8px] lg:text-[12px] leading-4 bg-black text-white h-7 lg:h-10 px-1 lg:px-4 py-0 lg:py-2 uppercase rounded-[10px] '> shop now</button>


          </div>

        </div>


      </div>
      {/* popular category */}
      <div className='mt-3.5 bg-white p-7 w-full'>
        <h1 className='font-bold text-lg leading-5 uppercase'>popular category</h1>
        <div>
          <PopularCategory />
        </div>

      </div>
      {/* category section */}
      <div className='bg-white md:p-7 md:py-7 mt-4 max-w-340 '>

        {/* choose category 1st part */}
        <FileterCategory category={category} brand={brand} color={color}  />

      </div>
      {/* 2n part */}
      

    </div>





  )
}

export default page