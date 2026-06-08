import React from 'react'
import Image from 'next/image';
// import redmiNote from '../../../../public/frontendImages/redmiNote.png'
// import iphone from '../../../../public/frontendImages/iphone.png'
// import CardSlider from './Card';
import CardSlider from './Card';
// import minicase from '../../../../public/frontendImages/minicase.png'
import tablate from '../../../../public/frontendImages/tablate.png'
import Link from 'next/link';

function TopSellPhone({redmi,iphone,cardimg}) {
    return (
        <div className='max-w-325 mx-auto   '>
            <div className='bg-[#01A49E] px-7 py-4 text-white flex items-center justify-between'>
                <h1 className='uppercase font-bold text-[18px]'>Top Sell Phone</h1>
                <Link href='/topcelltablate' >
                <span className='capitalize pointer'>view all</span>
                </Link>
            </div>
            <div className='bg-white p-7 relative flex flex-wrap '>
                <Image src={redmi} alt='banner' className='w-full lg:w-112.5 xl:w-145' />
                <div className='absolute top-12 left-15 flex flex-col gap-0 lg:gap-2.5'>
                    <h1 className='font-medium text-[16px] lg:text-2xl uppercase'>redmi note <br />
                        12 Pro+ 5g</h1>
                    <p className='font-normal text-[8px] lg:text-[12px] leading-5 text-[#666666]'>Rise to the challenge</p>
                    <button className='bg-[#222222] uppercase px-2 lg:px-4  w-25 py-2 text-white font-medium hidden lg:block text-[11px] rounded-lg'>shop now</button>
                </div>
                {/* top selling phone */}
                <div className='m-5 grid gap-3  grid-cols-2 md:grid-cols-3 lg:grid-cols-3  w-full  lg:w-112.5 xl:w-145'>
                    {
                        [1, 2, 3, 4, 5, 6].map(
                            (data,index) => {
                                return (
                                    <div key={index} className='flex items-center gap-7 mt-2.5 '>
                                        <div>
                                            <h1 className='font-bold text:-[12px] lg:text-[14px] leading-4'>iPhone (iOS)</h1>
                                            <span className='font-normal text-[10px] lg:text-[12px] text-[#666666] leading-4'>74 items</span>
                                        </div>
                                        <Image src={iphone} alt='ophone' />
                                    </div>
                                )
                            }
                        )
                    }

                </div>

            </div>
            <hr />
            <div className='bg-white'>
            <CardSlider prod10={cardimg}/>
            </div>


        </div>
    )
}

export default TopSellPhone;