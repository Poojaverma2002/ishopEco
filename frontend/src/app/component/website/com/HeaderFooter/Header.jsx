"use client";

import Image from "next/image";
import usa from '../../../../../../public/frontendImages/usa.png'
// import Rectangle2 from '../../../../public/frontendImages/Rectangle2.png'
import Rectangle2 from '../../../../../../public/frontendImages/Rectangle2.png'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { IoIosArrowDown ,IoMdContacts } from "react-icons/io";
import { Menu, X } from "lucide-react";
import { IoHome } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";
import { FaShoppingCart } from "react-icons/fa";
// import { IoMdContacts } from "react-icons/io";
import { FcAbout } from "react-icons/fc";








import {
  Phone,
  ShoppingCart,
  Truck,
  DollarSign,
  Globe,
  User,
} from "lucide-react";

function TopBar() {
  return (
    <>
      <div className="w-full  bg-white text-sm">
        <div className="max-w-325 mx-auto flex flex-col md:flex-row items-center justify-between px-4 py-2 gap-2">

          {/* Left Section */}
          <div className="flex items-center gap-2 text-gray-700">

            <span className="font-medium">Hotline 24/7:</span>
            <span className="text-blue-600 font-semibold">
              (025) 3886 25 16
            </span>
          </div>

          {/* Right Section */}
          <div className="flex flex-wrap items-center gap-4 text-gray-600">

            <button className="flex items-center gap-1 hover:text-blue-600 transition">

              Sell on Swoo
            </button>

            <button className="flex items-center gap-1 hover:text-blue-600 transition">

              Order Tracking
            </button>

            {/* Currency */}
            <div className="flex items-center gap-1">

              <select className="bg-transparent focus:outline-none cursor-pointer">
                <option>USD</option>
                <option>INR</option>
                <option>EUR</option>
              </select>
            </div>

            {/* Language */}
            <div className="flex items-center gap-1">
              <Image src={usa} alt="logo" />
              <select className="bg-transparent focus:outline-none cursor-pointer">
                <option>ENG</option>
                <option>HIN</option>
              </select>
            </div>

          </div>
        </div>
      </div>


    </>
  );
}

// second








function Navbar() {
  const pathname = usePathname();
  
  
//  nav bar
// const header = [
//     {
//       icon:IoHome,
//       name:"home",
//       path:"/"
//     },
//     {
//       icon:FcAbout,
//       name:"about",
//       path:"/about"
//     },
//     {
//       icon:CgProfile,
//       name:"profile",
//       path:"/profile"
//     },
//     {
//       icon:FaShoppingCart,
//       name:"cart",
//       path:"/cart"
//     },
//     {
//       icon:IoMdContacts,
//       name:"contact",
//       path:"/contact"
//     },
//   ]
  const nav = [
    {
      icon:IoHome,
      name:"home",
      path:"/"
    },
    {
      icon:FcAbout,
      name:"about",
      path:"/about"
    },
    {
      icon:CgProfile,
      name:"profile",
      path:"/profile"
    },
    {
      icon:IoMdContacts,
      name:"contact",
      path:"/contact"
    },
    {
      icon:FaShoppingCart,
      name:"cart",
      path:"/cart"
    },
    {
      name:"product",
      path:"/topcelltablate"
    }
    
  ]

  return (
    <>
      <header className="w-full   bg-white ">
        <div className="max-w-325  mx-auto px-4 py-3 flex items-center justify-between">

          {/* Logo */}
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2">
              <Image
                src={Rectangle2} // put logo in public folder
                alt="Swoo Tech Mart"
                width={40}
                height={40}
              />
              <span className="font-bold text-sm leading-tight">
                SWOO <br /> TECH MART
              </span>
            </div>
            {/* nav */}
            <nav className="hidden lg:flex items-center gap-8 text-sm font-bold">
              {
                nav.filter(nav=>!["profile","cart"].includes(nav.name)).map(
                  (nav,index)=>{
                    const isactive = pathname === nav.path;
                    return(
                      <Link key={index} href={nav.path} className={`hover:text-blue-600 font-bold text-sm leading-5 uppercase ${isactive ? "text-black" : "text-gray-500"} `}>{nav.name}</Link>
                      
                    )
                  }
                )
              }
              
            </nav>
          </div>

          {/* Desktop Menu */}


          {/* Right Section */}
          <div className="hidden md:flex items-center gap-6 text-sm">
            <div className="flex items-center gap-1">
              <Link href="/profile">
              <span className=" relative w-40 h-40 rounded-[50%]  bg-gray-300 px-5 py-3">
                <span className=" absolute -right-1 -bottom-1 w-5 h-5 text-[10px] text-center bg-[#01A49E] rounded-[50%] px-2 py-1" >P</span>
              </span>
              </Link>
              <Link href="/login">
                <span className="hover:text-blue-600 cursor-pointer">
                  Log in /
                </span>
              </Link>
              <Link href="/register">
                <span>Register</span>
              </Link>
            </div>
            <Link href="/cart">
              <div className=" relative flex items-center gap-1 font-semibold">
                <span className="absolute -top-4 -left-2 w-5 h-5 text-[10px] text-center bg-[#01A49E] rounded-[50%] px-2 py-1">1</span>

                <FaShoppingCart size={22} />
                <span>$1,689.00</span>
              </div>
            </Link>
          </div>

          {/* Mobile login register  */}
          <div className="flex gap-1.5 md:hidden text-lg font-bold capitalize">
            <Link href="/login">Login</Link>
            <Link href="/register">register</Link>
          </div>

        </div>

        


        {/* mobile menu */}

        <div className="w-full border-t border-gray-400 p-5  flex justify-between fixed left-0 -bottom-0 bg-white lg:hidden z-50">

          {
            nav.filter(nav=>!["product"].includes(nav.name)).map(
              (nav,index)=>{
                const isActive = pathname===nav.path;
                const Icon = nav.icon;
                return(
                            <Link key={index} href={nav.path}>
                            <div key={index} className={`flex flex-col gap-1.5 text-sm items-center capitalize ${isActive ? "text-black" : "text-gray-500"}`}>
                              
            {Icon && <Icon className="text-2xl"/>}

            {nav.name}
          </div>
          </Link>
                )
              }
            )
            
          }

          

        </div>
      </header>


    </>
  );
}


// search bar
import { Search, ChevronDown } from "lucide-react";

function SearchBar() {
  return (
    <div className="w-full bg-[#01A49E]">
      <div className="max-w-325  mx-auto  px-3 py-3 sm:px-4  flex justify-between  flex-col md:flex-row items-center gap-4">

        {/* Search Box */}
        <div className="flex  items-center bg-white rounded-full w-full xl:w-150  px-1 md:px-2 md:py-3 py-1 ">

          {/* Category */}
          <div className="flex items-center gap-1 text-[13px] md:text-[20px]  text-gray-700 border-r pr-1 pl-1.5 md:pr-3">
            <span >All Categories</span>
            <ChevronDown size={16} />
          </div>

          {/* Input */}
          <input
            type="text"
            placeholder="Search anything..."
            className="flex-1 md:px-3 md:text-2xl outline-none"
          />

          {/* Search Icon */}
          <div className="w-8 h-8  hidden sm:flex items-center justify-center rounded-full bg-teal-600 text-white">
            <Search size={16} />
          </div>
        </div>

        {/* Right Info */}
        <div className="hidden xl:flex  items-center gap-12 text-white text-xs xl:text-[14px] font-semibold">
          <span>FREE SHIPPING OVER $199</span>
          <span>30 DAYS MONEY BACK</span>
          <span>100% SECURE PAYMENT</span>
        </div>

      </div>
    </div>
  );
}



export { TopBar, Navbar, SearchBar }
