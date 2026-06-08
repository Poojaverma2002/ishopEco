import React from 'react'
import Image from 'next/image';
import audio from '../../../../public/frontendImages/audio.png'
import smallspeaker from '../../../../public/frontendImages/smallspeaker.png'

function AudioGaming() {
    return (
        <div className='max-w-325  mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1.5 mt-5'>
            {
                [1, 2, 3].map(
                    (data,index) => {
                        return (

                            <div key={index} className=''>
                                <div className='p-7  bg-white  flex flex-col gap-7 rounded-[10px]'>
                                    <div className='flex justify-between'>
                                        <h1 className='font-bold text-[18px] leading-5'>Audios & Cameras</h1>
                                        <span className='font-normal text-[18px] text-[#666666] capitalize'>view all</span>
                                    </div>
                                    <Image src={audio} alt='audio' className='mx-auto' />
                                    <div className='grid grid-cols-2 gap-7'>

                                        {
                                            [1, 2, 3, 4,].map(
                                                (speaker, index) => {
                                                    return (

                                                        <div key={index} className='flex flex-col items-center'>

                                                            <Image src={smallspeaker} alt='speaker' />
                                                            <h3 className='capitalize font-bold text-[18px]'>speaker</h3>
                                                            <p className='capitalize font-normal text-[12px] text-[#666666]'>12 items</p>
                                                        </div>
                                                    )

                                                }
                                            )
                                        }
                                    </div>



                                </div>
                            </div>
                        )
                    }
                )
            }
        </div>

    )
}

export default AudioGaming;