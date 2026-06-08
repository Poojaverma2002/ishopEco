import React from "react";
import Image from "next/image";

import england from '../../../../../public/frontendImages/england.png'
import paypal from '../../../../../public/frontendImages/paypal.png'
import rangbiranga from '../../../../../public/frontendImages/rangbiranga.png'
import visa from '../../../../../public/frontendImages/visa.png'
import string from '../../../../../public/frontendImages/string.png'
import kprna from '../../../../../public/frontendImages/kprna.png'
import { ChevronDown } from "lucide-react";
import {
    FaTwitter,
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaPinterestP,
} from "react-icons/fa";

export default function Footer() {
    return (
        <footer className=" bg-white">
            <div className="max-w-325 mx-auto px-6 py-14">

                {/* Top Section */}
                {/* grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 */}
                <div className=" flex justify-between flex-wrap gap-4">

                    {/* Brand Info */}
                    <div className="">
                        <h3 className="font-bold mb-4 text-[20px] sm:text-sm md:text-4xl lg:text-[18px]">SWOO - 1ST NYC TECH ONLINE MARKET</h3>

                        <p className="text-[20px] md:text-2xl lg:text-sm text-gray-500">HOTLINE 24/7</p>
                        <p className="text-2xl  font-bold text-orange-500 my-2">
                            (025) 3686 25 16
                        </p>

                        <p className="text-[14px] md:text-[28px] lg:text-sm text-gray-500 leading-6">
                            257 Thatcher Road St, Brooklyn, Manhattan, NY 10092
                        </p>

                        <p className="text-[18px] lg:text-sm text-gray-500 mt-2">
                            contact@swootechmart.com
                        </p>

                        <div className="flex gap-3 mt-5">
                            <Icon><FaTwitter /></Icon>
                            <Icon><FaFacebookF /></Icon>
                            <Icon><FaInstagram /></Icon>
                            <Icon><FaYoutube /></Icon>
                            <Icon><FaPinterestP /></Icon>
                        </div>


                    </div>

                    {/* Columns */}


                    <div className="gap-16   py-8 md:py-5 lg:py-0 md:gap-25 lg:gap-18 grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
                        <Column
                            title="TOP CATEGORIES"
                            items={[
                                "Laptops",
                                "PC & Computers",
                                "Cell Phones",
                                "Tablets",
                                "Gaming & VR",
                                "Networks",
                                "Cameras",
                                "Sounds",
                                "Office",
                            ]}
                        />

                        <Column
                            title="COMPANY"
                            items={[
                                "About Swoo",
                                "Contact",
                                "Career",
                                "Blog",
                                "Sitemap",
                                "Store Locations",
                            ]}
                        />

                        <Column
                            title="HELP CENTER"
                            items={[
                                "Customer Service",
                                "Policy",
                                "Terms & Conditions",
                                "Track Order",
                                "FAQs",
                                "My Account",
                                "Product Support",
                            ]}
                        />

                        <Column
                            title="PARTNER"
                            items={[
                                "Become Seller",
                                "Affiliate",
                                "Advertise",
                                "Partnership",
                            ]}
                        />
                    </div>

                </div>
                {/* btn nexsletter */}
                <div className="flex flex-wrap justify-between items-center">
                    <div className="flex items-center gap-3">

                        {/* Currency Button */}
                        <button className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium bg-white hover:border-orange-500 transition">
                            USD
                            <ChevronDown size={16} />
                        </button>

                        {/* Language Button */}
                        <button className="flex items-center gap-2 border border-gray-200 rounded-lg px-4 py-2 text-sm font-medium bg-white hover:border-orange-500 transition">
                            <Image
                                src={england}
                                alt="English"
                                width={20}
                                height={14}
                                className="rounded-sm"
                            />
                            Eng
                            <ChevronDown size={16} />
                        </button>

                    </div>
                    <div className=" pt-10">

                        <div className="flex w-full flex-col lg:flex-row justify-between items-center gap-6">

                            <h3 className="font-bold text-lg md:text-[35px] lg:text-[18px]">
                                SUBSCRIBE & GET{" "}
                                <span className="text-orange-500">10% OFF</span> FOR YOUR FIRST ORDER
                            </h3>

                            <div className="flex w-full  border rounded overflow-hidden">
                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    className="flex-1 px-1 lg:px-2 py-2 outline-none"
                                />
                                <button className="bg-orange-500 text-white px-2 lg:px-8 font-semibold">
                                    SUBSCRIBE
                                </button>
                            </div>
                        </div>

                        <p className="text-xs text-gray-500 mt-4">
                            By subscribing, you're accepted the our{" "}
                            <span className="underline cursor-pointer">Policy</span>
                        </p>
                    </div>
                </div>
            


                {/* Bottom Bar */}
                <div className="border-t mt-10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">

                    <p>© 2024 Shawonet3. All Rights Reserved</p>

                    <div className="flex gap-4 items-center">
                        <Image src={paypal} alt="paypal"/>
                        <Image src={rangbiranga} alt="rangbiranga" />
                        <Image src={visa} alt="visa" />
                        <Image src={string} alt="string" />
                        <Image src={kprna} alt="kprna" />
                    </div>

                    <p className="text-blue-500 cursor-pointer">Mobile Site</p>
                </div>
            </div>
        </footer>
    )
}




function Column({ title, items }) {
  return (
    <div>
      <h4 className="font-bold text-[20px] sm:text-sm  md:text-[35px] lg:text-[18px]  mb-4">{title}</h4>
      <ul className="space-y-2 text-sm md:text-3xl lg:text-sm text-gray-500">
        {items.map((item, i) => (
          <li key={i} className="hover:text-orange-500 cursor-pointer">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}


function Icon({ children }) {
  return (
    <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-orange-500 hover:text-white transition cursor-pointer">
      {children}
    </div>
  );
}