"use client"
import React from 'react'
import { useState } from 'react'
import Image from 'next/image'
import descriptionimg from '../../../../../../public/frontendImages/product/descriptionimg.jpg'
import game from '../../../../../../public/frontendImages/product/game.png'
import human from '../../../../../../public/frontendImages/product/human.png'
import Link from 'next/link'

function Accordian() {
    const [activeBox, setActiveBox] = useState(1);
    const boxes = [
        { id: 1, title: "description", title2: "reviews (5)", title3: "additional information", subtitle: "From the manufacturer", content: "Built for ultra-fast performance, the thin and lightweight Samsung Galaxy Tab S2 goes anywhere you go. Photos, movies and documents pop on a crisp, clear Super AMOLED display. Expandable memory lets you enjoy more of your favorite content. And connecting and sharing between all your Samsung devices is easier than ever. Welcome to life with the reimagined Samsung Galaxy Tab S2. Watch thev world come to life on your tablet's Super AMOLED display * . With deep contrast, rich colors and crisp details, you won't miss a thing" },
        {
            id: 2, title: "reviews"
        },
        {
            id: 3, title: "additional information"
        }

    ];


    return (
        <div className='flex flex-col gap-7'>

            <div className='flex gap-10 md:gap-12'>
                {
                    boxes.map(
                        (boxes, index) => {
                            const isOpen = activeBox === boxes.id;
                            return (


                                <h1 key={index} onClick={() => { setActiveBox(boxes.id) }} className={`font-bold text-sm  md:text-lg leading-7 uppercase ${isOpen ? "border-b pb-3 text-black" : " text-gray-600"}`} >{boxes.title}</h1>




                            )
                        }
                    )
                }

            </div>
            {/* contect */}

            <div className=''>
                {
                    boxes.map(
                        (boxes, index) => {
                            const isOpen = activeBox === boxes.id;

                            return (
                                <div key={index}>
                                    {
                                        isOpen && (

                                            <div className=' flex flex-col gap-7'>

                                                <p className='mt-7 font-normal text-sm leading-6 text-justify' >{boxes.content}</p>

                                                <Image src={descriptionimg} alt='description' className=' w-full l lg:max-h-[400px]  rounded-[12px]' />
                                                <div>
                                                    <h2 className='font-bold text-lg leading-5'>{boxes.subtitle}</h2>
                                                    <p className='mt-3 font-normal text-sm leading-6 text-justify' >{boxes.content}</p>
                                                    <div className='flex justify-between  mt-4 flex-wrap md:gap-2.5 md:flex-nowrap gap-y-3.5'>
                                                        <Image src={human} alt='human' className='w-full' />
                                                        <Image src={human} alt='human' className='w-full' />

                                                    </div>

                                                </div>
                                                <div>
                                                    <h2 className='font-bold text-lg leading-5'>{boxes.subtitle}</h2>
                                                    <p className='mt-3 font-normal text-sm leading-6 text-justify' >{boxes.content}</p>
                                                </div>
                                                <Link href='/about'>
                                                    <p className='font-normal text-sm leading-5 uppercase text-[#0D6EFD]'>show more</p>
                                                </Link>

                                            </div>
                                        )
                                    }
                                </div>

                            )


                        }
                    )
                }
            </div>
        </div>
    )
}

export default Accordian