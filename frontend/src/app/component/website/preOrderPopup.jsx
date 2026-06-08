import React from 'react'
import Image from 'next/image';
import watchbanner from '../../../../public/frontendImages/watchbanner.png'


function PreOrderPopup() {
    return (
        <div className='  bg-[#01A49E] mx-auto mt-0 hidden  lg:block shadow-2xl mb-4'>

            <div className=' bg-[#01A49E] w-full max-w-325 mx-auto flex items-center justify-around relative'>
                {/* postion appolo */}
                
                
                
                <div>
                    <p className='uppercase text-white text-2xl'>Pre order</p>
                    <p className='capitalize text-white mt-7 font-normal text-[14px]'>from $2563</p>
                </div>
                <Image src={watchbanner} alt='watchbanner' className='z-10 mt-2.5' />
                <div className='capitalize z-10'>
                    <p className=' font-normal text-[12px] leading-4 text-white'>Opplo Watch Sport <br /> series 8</p>
                    <p className='font-[300px] text-3xl leading-9 mt-2.5 text-white'>A healthy leap ahead</p>
                </div>
                {/* bg gray watch */}
                <div className='bg-[#5F81A2] -z-0 absolute top-0 left-72 p-17 mx-20 rounded-[30px] max-w-[450px] w-[450px]'>

                </div>
                {/* discoverbtn */}
                <button className='  h-10 capitalize px-4 py-1.5 rounded-full bg-white font-semibold leading-5 text-[14px]'>discover now</button>

            </div>

        </div>
    )
}

export default PreOrderPopup;