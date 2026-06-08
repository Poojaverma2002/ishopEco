"use client"
import { LuLayoutDashboard } from "react-icons/lu";
import { GrDocumentText } from "react-icons/gr";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { FaRegClock } from "react-icons/fa";
import { CiSettings } from "react-icons/ci";
import Link from "next/link";
import { usePathname } from "next/navigation";





export default function Sidebar() {
    const pathname = usePathname();
    const nav = [
        {
            icon: LuLayoutDashboard,
            name:"Dashboard",
            path:"/admin"

        },
        {
            icon: GrDocumentText,
            name:"Category",
            path:"/admin/category"

        },
        {
            icon: MdOutlineProductionQuantityLimits,
            name:"Product",
            path:"/admin/product"

        },
        {
            icon: MdOutlineProductionQuantityLimits,
            name:"Brand",
            path:"/admin/brand"

        },
        {
            icon: FaRegClock,
            name:"Color",
            path:"/admin/color"

        },
        {
            icon: CiSettings,
            name:"Settings",
            path:"/settings"

        },
        
    ]
  return (
    <aside className="w-78 h-[100wh] bg-white shadow-xl flex flex-col ">
        <div className="px-6 pr-6 py-5">
            <h1 className="text-2xl font-bold text-[#ff7b00]">Admin 
                <span className="text-black">Pannel</span>
            </h1>
        </div>
        <nav className="p-4 space-y-1 flex-1">
            {
                nav.map(
                    (item,index)=>{
                        const active = pathname === item.path
                        const Icon = item.icon;
                        return(
                            <Link  key={index} href={item.path} className={` text-[20px] group flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${active ? "bg-[#ff7b00] text-white shadow-md" :"text-gray-600 hover:bg-orange-50 hover:text-[#ff7b00]"}`}> 
                                <Icon className={`${active ? "text-white" : "text-[#ff7b00] group-hover:text-[#ff7b00]"}`}/>
                                <span className="font-medium">{item.name}</span>

                                {active && (
                                <span className="ml-auto w-2 h-2 bg-white rounded-full"></span>
                            )}


                            </Link>
                        )
                    }
                )
            }

        </nav>


    </aside>
  )
}
