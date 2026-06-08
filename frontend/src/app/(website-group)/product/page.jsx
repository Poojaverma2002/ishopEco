
import React from 'react'
import Image from 'next/image'
import dealsphone from '../../../../public/frontendImages/dealsphone.png'
import samsang from '../../../../public/frontendImages/product/samsang.jpg'
import dealingphone from '../../../../public/frontendImages/dealingphone.png'
import midnightcell from '../../../../public/frontendImages/product/midnightcell.jpg'
import gift from '../../../../public/frontendImages/product/gift.png'
import affrim from '../../../../public/frontendImages/product/affrim.png'
import Link from 'next/link'
import greencheck from '../../../../public/frontendImages/product/greencheck.png'
import paypal2 from '../../../../public/frontendImages/product/paypal2.png'
import paymentmethod from '../../../../public/frontendImages/product/paymentmethod.png'
import whiteHeadphone from '../../../../public/frontendImages/product/whiteHeadphone.jpg'
import watch from '../../../../public/frontendImages/product/watch.jpg'
import game from '../../../../public/frontendImages/product/game.png'
import camerabanner from '../../../../public/frontendImages/topcell/camerabanner.png'
import Recentlyview from '../../component/website/Recentlyview'
import { IoMdRefresh, IoMdHeart } from "react-icons/io";

import { FaTruck } from "react-icons/fa";


import {
    FaTwitter,
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaPinterestP,
} from "react-icons/fa";
import Accordian from '@/app/component/website/com/accordian/Accordian'
import CardSlider from '@/app/component/website/Card'
function page() {
    
    return (
        <div className='max-w-340 mx-auto mb-20'>
            <div className="bg-white rounded-lg p-4 mb-6 mt-6 text-sm text-gray-500">
                Home / pages / Top cell & Tablate / <span className="font-semibold text-black">Redmi Cell</span>
            </div>
            <div className='bg-white rounded-[10px] py-8  lg:p-8   mb-0 flex justify-between flex-wrap xl:flex-nowrap  '>
                {/* left */}
                <div className='w-full    lg:w-[971px] '>

                    {/* SellPhone Product */}
                    <div className='flex w-full flex-wrap mx-auto rounded-[10px]   lg:px-4  flex-wrap p-3'>
                        <div className=' w-full mx-auto lg:w-3/6 '>

                            <div className='relative'>

                                {/* pricebtn */}

                                <button className=' absolute -top-15 left-5 bg-[#01A49E] rounded-[10px] px-3 py-1 text-white uppercase text-[12px] lg:text-[15px] text-justify '>save
                                    <p className='font-medium text-[14px] lg:text-[18px]'>$199.23</p>
                                </button>
                                {/* cercile */}
                                <span className=' absolute -top-15 right-0 p-4 bg-gray-300 rounded-[50%]'></span>


                                <Image src={samsang} alt='dealsphone' className='mt-12  lg:h-[550px] mx-auto lg:w-[524px]' />
                            </div>
                            <div className=' mx-auto flex justify-around gap-1 items-center mt-8'>
                                {
                                    [1, 2, 3, 4].map(
                                        (deals, index) => {
                                            return (
                                                <Image key={index} src={dealsphone} alt='phone' className='mb-6 ' />
                                            )


                                        }
                                    )
                                }

                            </div> 
                        </div>
                        {/* product details */}
                        <div className='w-full mx-auto lg:w-3/6  px-3.5 flex flex-col gap-5'>
                            <h1 className='font-bold text-[18px] md:text-2xl'>Xioma Redmi Note 11 Pro 256GB 2023, Black

                                Smartphone</h1>
                            <p className='text-[#01A49E] text-[22px] md:text-3xl xl:text-2xl'>$569.00
                                <span className='text-[#666666] text-[16px] line-through'>$759.00</span>
                            </p>
                            <ul className='list-disc marker:text-gray-500 px-4'>
                                {
                                    [1, 2, 3].map(
                                        (li, index) => {
                                            return (
                                                <li key={index} className='font-normal text-[16px] md:text-2xl lg:text-[16px] leading-5 '> Intel LGA 1700 Socket: Supports 13th & 12th Gen Intel Core</li>
                                            )
                                        }
                                    )
                                }
                            </ul>
                            {/* buttons free shiping */}
                            <div className='flex gap-1'>
                                <button className='uppercase p-3 text-[#01A49E] rounded-md bg-gray-200 text-[14px] lg:text-[16px]'>free shiping</button>
                                <button className='uppercase p-3 text-[#F1352B] rounded-md bg-[#efaaa6] text-[14px] lg:text-[16px]'>free gift</button>
                            </div>
                            {/* hr use */}
                            <hr className='text-gray-500 ' />
                            {/* color */}
                            <div className='mt-5'>

                                <h2 className='font-bold text-sm leading-6 uppercase'>color: <span className='font-normal text-sm leading-6 text-gray-500 capitalize'>Midnight Blue</span></h2>
                                <div className="mt-2 flex gap-3 lg:justify-between flex-wrap lg:flex-nowrap">
                                    {
                                        [1, 2, 3].map(
                                            (data, index) => {
                                                return (
                                                    <div key={index} className='border p-2.5 border-green-700 w-[130px] rounded-[10px]'>
                                                        <div className='flex items-center gap-2.5'>
                                                            <Image src={midnightcell} alt='midnightBlue' className='w-[35px] h-[35px]' />
                                                            <div className='font-normal text-sm leading-3'>
                                                                <h1 className='font-normal text-[12px] leading-3.5 mb-1'>Midnight
                                                                    Blue</h1>
                                                                <span className=' font-bold text-[12px] leading-3.5'>$569.00</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            }
                                        )
                                    }

                                </div>
                            </div>

                            {/* memory */}


                            <div className='mt-5 border-b border-gray-500 pb-6'>

                                <h2 className='font-bold text-sm leading-6 uppercase'>memory: <span className='font-normal text-sm leading-6 text-gray-500 capitalize'>128GB</span></h2>
                                <div className="mt-2 flex gap-2.5 lg:gap-1 flex-wrap ">
                                    {
                                        [1, 2, 3, 4].map(
                                            (data, index) => {
                                                return (
                                                    <div key={index} className='border px-6 py-2 border-green-700  rounded-[10px]'>
                                                        <div className='flex items-center gap-2.5'>

                                                            <div className='font-normal text-sm leading-3'>
                                                                <h1 className='font-bold text-[12px] leading-5 mb-1'>128GB</h1>

                                                            </div>
                                                        </div>
                                                    </div>
                                                )
                                            }
                                        )
                                    }

                                </div>
                            </div>

                            {/* gift card */}
                            <div className='bg-[#ECF6EC] rounded-[10px] p-3.5 flex lg:justify-between gap-3 md:gap-10 lg:gap-0'>
                                <Image src={gift} alt='gift' className='w-[70px] mt-5 lg:mt-0 lg:w-0 h-[80px]  ' />
                                <ul className='font-normal text-[10px] md:text-lg leading-6 list-[square] list-ouside'>
                                    <li> Buy <span className='text-red-400'> 02 </span> boxes get a Snack Tray</li>
                                    <li>  Buy 04  <span className='text-red-400'> 02 </span>boxes get a free Block Toys</li>
                                    <p className='font-normal text-[10px] md:text-lg lg:text-[12px] leading-5 italic text-gray-500 mt-5'>Promotion will expires in: 9h00pm, 25/5/2024</p>
                                </ul>
                            </div>
                            {/* additional details */}
                            <div>
                                <h2 className='font-bold text-sm leading-6 uppercase'>SKU: <span className='font-normal text-sm leading-6 text-gray-500 capitalize'>ABC025168</span></h2>
                                <h2 className='font-bold text-sm leading-6 uppercase'>Category: <span className='font-normal text-sm leading-6 text-gray-500 capitalize'>Cell Phones & Tablets</span></h2>
                                <h2 className='font-bold text-sm leading-6 uppercase'>Brand: <span className='font-normal text-sm leading-6 text-[#1ABA1A] capitalize '>sumsong</span></h2>

                            </div>
                            {/* social  */}
                            <div className="flex gap-3 mt-5">
                                <Icon><FaTwitter /></Icon>
                                <Icon><FaFacebookF /></Icon>
                                <Icon><FaInstagram /></Icon>
                                <Icon><FaYoutube /></Icon>
                                <Icon><FaPinterestP /></Icon>
                            </div>


                        </div>
                    </div>
                </div>
                {/* product add to cart right */}
                <div className='w-full xl:w-[302px] p-1.5 lg:p-0'>
                    <div className='bg-[#EDEFF6] p-8 rounded-[10px] flex  flex-col gap-4'>
                        <div className='flex flex-col gap-4 border-b border-gray-400 pb-3.5' >
                            <h3 className='font-normal text-[12px] leading-5 text-gray-400 uppercase'>Total Price:</h3>
                            <p className='font-bold text-3xl leading-9'>$609.00</p>
                            <div className='flex items-center gap-2.5'>
                                <div className='flex items-center'>
                                    <Image src={affrim} alt='affrim' />
                                    <p className='text-[#DC3545] font-bold text-[12px] leading-3'>$49/m</p>
                                </div>
                                <p>in 12 months. <Link href="#" ><span className='border-b border-blue-500 text-blue-500'> See more</span></Link></p>
                            </div>

                        </div>
                        {/* in stock add to card */}
                        <div>
                            <div className='flex gap-1 items-center'>
                                <Image src={greencheck} alt='check' />
                                <p className='font-normal text-[12px] leading-5 capitalize'>in stock</p>
                            </div>
                            <div className='mt-5 flex flex-col gap-2.5'>
                                <div className='flex justify-between rounded-[10px] font-black text-sm leading-3.5 bg-white p-5 '>
                                    <p>-</p>
                                    <p>1</p>
                                    <p>+</p>
                                </div>
                                <div className='rounded-[10px] font-medium text-[12px] leading-5 uppercase bg-[#01A49E] p-5 text-white  text-center'>
                                    Add To Cart
                                </div>
                                <div className='flex justify-center rounded-[10px] font-medium text-[12px] leading-5 uppercase bg-[#F6AB4A] p-5  text-black'>
                                    buy with
                                    <Image src={paypal2} alt='paypal' className='text-center' />

                                </div>
                            </div>
                        </div>

                        {/* wishlist */}
                        <div className='font-normal border-b border-gray-400 pb-5 text-[#666666] text-sm leading-5 flex justify-between'>
                            <div className='flex items-center gap-1'>
                                <IoMdHeart className='text-green-600 text-lg' />
                                Wishlist added
                            </div>
                            <div className='flex items-center gap-1'>
                                <IoMdRefresh className='text-lg' /> Compare

                            </div>
                        </div>
                        {/* safe payment */}
                        <div>
                            <h3 className='font-normal text-[12px] leading-4 text-gray-500 capitalize'>Guaranteed Safe Checkout</h3>
                            <Image src={paymentmethod} alt='payment' className='mt-3.5' />
                        </div>

                    </div>
                    {/* quick order */}
                    <div className='bg-[#EDEFF6] p-8 rounded-[10px] flex  flex-col gap-4 mt-2.5'>
                        <button className='font-normal text-[12px] leading-5 bg-black py-3 pl-10 rounded-lg text-white w-[151px]'> Quick Order 24/7</button>
                        <p className='font-bold text-2xl leading-7'>(025) 3886 25 16</p>

                    </div>
                    {/* shiping */}
                    <div className='flex mt-3 gap-3 items-center'>
                        <FaTruck />
                        <p className='font-normal text-sm leading-6 capitalize text-gray-400'>Ships from <span className='text-black'> United States</span></p>
                    </div>
                </div>



            </div>
            {/* frquentlu bought together */}
            <div className=' w-full mt-4 flex gap-8 ' >
                {/* left */}
                <div className='p-7 bg-white rounded-[10px] w-full  lg:w-[1018px] flex flex-wrap 
                xl:flex-nowrap justify-between'>
                    {/* left product */}
                    <div>
                        <h1 className='font-bold text-lg leading-5 uppercase'>frequently bought together</h1>
                        {/* product  */}
                        <div className='flex w-22 h-22 md:w-48 md:h-52 items-center '>
                            <Image src={samsang} alt='samsung' />
                            <div className='bg-gray-400 rounded-[50%] px-2 py-1 lg:px-3 lg:py-2 w-7
                            h-7 lg:w-10 lg:h-10 text-sm lg:text-2xl text-center'>+</div>
                            <Image src={whiteHeadphone} alt='headphone' />
                            <div className='bg-gray-400 rounded-[50%] px-2 py-1 lg:px-3 lg:py-2 w-7
                            h-7 lg:w-10 lg:h-10 text-sm lg:text-2xl text-center'>+</div>
                            <Image src={watch} alt='watch' className='text-white' />
                        </div>
                        {/* product details */}
                        <ul className=' flex  flex-col gap-1.5  md:gap-4'>
                            {
                                [1,2,3].map(
                                    (data,index)=>{
                                        return(
                                            <li key={index} className='flex gap-1 items-center md:font-bold text-[14px] md:text-lg xl:text-sm leading-5 text-black'>
                                <div className='bg-white border hidden lg:block border-gray-500 w-3.5 h-3.5 rounded-[3.5px]'></div>
                                <span>This item: <span className='text-gray-500 font-normal' > Somseng Galatero X6 Ultra LTE 4G/128 Gb, Black Smartphone</span> <span className='text-[#DC3545]'>( $569.00 )</span></span>
                            </li>
                                        )
                                    }
                                )
                            }
                        </ul>
                    </div>
                    {/* right */}
                    <div className='p-4 flex flex-col gap-7'>
                        <div>
                            <h3 className='font-normal text-[12px] leading-5 text-gray-400 uppercase mb-3'>Total Price:</h3>
                            <p className='font-bold text-3xl leading-9 '>$609.00</p>
                        </div>

                        <div className='rounded-[10px] w-56  font-medium text-[12px] leading-5 uppercase bg-[#01A49E] p-4 text-white  text-center'>
                            Add To Cart
                        </div>
                        <div className='flex items-center gap-1 capitalize text-gray-400'>
                            <IoMdHeart className='text-gray-400 text-lg' />
                            ad all to wishlist
                        </div>
                    </div>
                </div>
                {/* right  img*/}

                <div className='w-[334px] hidden xl:block'>
                    <Image src={game} alt='game' className='rounded-[10px]' />
                    {/* cameraBanner */}
                    <div className='mt-4  hidden lg:block  rounded-2xl p-8 pr-20' style={{
                        backgroundImage: `url(${camerabanner.src})`,
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: 'cover'
                    }}>
                        <h5 className='font-bold text-2xl leading-7 text-white'>OKODo hero 11+
                            5K wireless</h5>
                        <p className='font-normal text-sm leading-5 text-gray-500 uppercase mt-8'>from</p>
                        <p className='font-normal text-3xl leading-9 text-[#27FD27]'>$169</p>
                    </div>
                </div>
            </div>

            {/* additonal info theory */}
            <div className='bg-white p-7 mt-4 rounded-[10px]'>
            <Accordian/>
            </div>

            {/* related product */}
            <div className='bg-white p-7 rounded-[10px] mt-4'>
                <h1 className='font-bold text-lg leading-5 uppercase'>related products</h1>
                <CardSlider prod10={samsang}/>

            </div>

            {/* Your Recently */}
            
                
                <Recentlyview w="1360px"/>

            

        </div>
    )
}

function Icon({ children }) {
    return (
        <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-orange-500 hover:text-white transition cursor-pointer">
            {children}
        </div>
    );
}

export default page