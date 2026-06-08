import React from 'react'
import { FaDollarSign } from "react-icons/fa";
import { IoDocumentTextOutline } from "react-icons/io5";
import { BsCheck2Circle } from "react-icons/bs";
import { BiErrorCircle } from "react-icons/bi";






function Product() {
    const card = [
        {
            icon: FaDollarSign,
            invoice: "Total Balance",
            balance: 45236655

        },
        {
            icon: IoDocumentTextOutline,
            invoice: "Total Invoices",
            balance: 4523

        },
        {
            icon: BsCheck2Circle,
            invoice: "Paid Invoices",
            balance: 5365

        },
        {
            icon: BiErrorCircle,
            invoice: "Unpaid Invoices",
            balance: 897

        }
    ]
    return (
        <>
            {
                card.map(
                    (item,index) => {
                        const Icon = item.icon;
                        return (
                            <div key={index} className=' bg-white flex flex-col px-6  py-7 rounded-2xl shadow-2xl gap-3 w-64 mx-auto'>
                                <div className='w-15 px-4 py-5 rounded-2xl flex items-center justify-center bg-[#FFEDD3]'>
                                    <Icon className='text-amber-600 text-2xl'/>
                                </div>
                                <div>
                                    <p className='text-sm text-gray-400 font-normal'>{item.invoice}</p>
                                    <h4 className='font-bold  text-[20px]'>{item.balance}</h4>
                                </div>
                            </div>

                        )

                    }
                )
            }
        </>

    )
}

export default Product