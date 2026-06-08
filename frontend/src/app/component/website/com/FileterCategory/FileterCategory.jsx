
"use client"
import React, { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation';
import CategorySlider from '../CategorySlider'
import { getProduct } from '@/apicall.js/api';
import { usePathname } from 'next/navigation';
import { Pointer } from 'lucide-react';
import { classNames } from 'primereact/utils';
import cameraBanner from "../../../../../../public/frontendImages/topcell/camerabanner.png"
import ProductCard from '@/app/component/website/com/productcard/ProductCard';
import samsang from '../../../../../../public/frontendImages/product/samsang.jpg'
import { Elsie_Swash_Caps } from 'next/font/google';




function FileterCategory({ category, brand, color }) {
    console.log(category, "category error ")
    const [selectedCat, setSelectedCat] = useState(null);
    const [selectedBrand, setSelectedBrand] = useState(null);
    const [selectedColor, setSelectedColor] = useState([])
    const [product, setProduct] = useState([]);
    const [min, setMin] = useState("");
    const [max, setMax] = useState("");
    const searchParams = useSearchParams();
    const catFromUrl = searchParams.get("category");
    const brandFromUrl = searchParams.get("brand")
    const colorFromUrl = searchParams.getAll('color_id')
    const minPrice = searchParams.get('min');
    const maxPrice = searchParams.get('max');

    const fectchProduct = async (category_slug = null, brand_slug = null, color_id = null, min, max) => {
        let url = `http://localhost:5000/product?`
        if (category_slug) {
            url += `category_slug=${category_slug}&`
        }
        if (brand_slug) {
            url += `brand_slug=${brand_slug}&`
        }
        if(color_id && color_id.length>0) {
           color_id.forEach((id)=>{
             url += `color_id=${id}&`
           })
        }
        if (min !== "" && min !== null) {
            url += `min=${min}&`
        }
        if (max !== "" && max !== null) {
            url += `max=${max}`
        }
        const res = await fetch(url);
        const data = await res.json();
        setProduct(data.data);

    }
    useEffect(() => {
        setSelectedCat(catFromUrl);
        setSelectedBrand(brandFromUrl)
        setSelectedColor(colorFromUrl || [])
        setMin(minPrice || "")
        setMax(maxPrice || "")
        fectchProduct(catFromUrl, brandFromUrl, colorFromUrl, minPrice, maxPrice)

    }, [catFromUrl, brandFromUrl, colorFromUrl, minPrice, maxPrice])

    const router = useRouter();
    function catHandler(slug) {
        const newCat = selectedCat === slug ? null : slug
        const params = new URLSearchParams();
        if (newCat) params.set("category", newCat)
        if (selectedBrand) params.set("brand", selectedBrand)
        router.push(`?${params.toString()}`)
        // fectchProduct(newCat, selectedBrand)
    }
    function brandHandler(slug) {
        const newBrand = selectedBrand === slug ? null : slug
        const params = new URLSearchParams();
        if (selectedCat) params.set("category", selectedCat);
        if (newBrand) params.set("brand", newBrand);
        router.push(`?${params.toString()}`)
    }
    function priceHandler() {
        const params = new URLSearchParams();
        if (selectedCat) params.set('category', selectedCat);
        if (selectedBrand) params.set('brand', selectedBrand);
        if (min) params.set('min', min);
        if (max) params.set('max', max);
        router.push(`?${params.toString()}`)
    }
    function colorHandler(id) {
        const newColor = selectedColor === id ? null : id 
        let updatedColor = [...selectedColor]
        if(updatedColor.includes(id)){
            updatedColor = updatedColor.filter((item)=> item !== id)
        }else{
            updatedColor.push(id)
        }
        setSelectedColor(updatedColor)
        const params = new URLSearchParams()
        if (selectedCat) params.set("category", selectedCat);
        if(selectedBrand) params.set("brand", selectedBrand)
        // if (newColor) params.set("color_id", newColor);
    updatedColor.forEach((color)=>{
        params.append("color_id",color)

    })
        if (min) params.set('min', min);
        if (max) params.set('max', max);
        router.push(`?${params.toString()}`)



    }
    function clearfilters() {
        router.push(`/topcelltablate`)
    }
    return (

        <div className=''>
            <div className='flex flex-wrap lg:flex-nowrap'>

                <div className=' lg:max-w-76.5  w-full bg-[#EEEFF6] rounded-[10px] p-8'>
                    {/* choose category for mobile */}
                    <div className='flex flex-col gap-8 lg:hidden'>
                        <h1 className='font-bold text-lg leading-5 uppercase'>categories</h1>
                        <div className='border border-gray-400 rounded-2xl p-3 bg-[#01A49E]'>
                            <select name="" id="" className='w-full outline-0'>
                                <option value="All" className='font-normal text-sm leading-5 flex flex-col gap-4 capitalize px-5'>All</option>
                                {
                                    [1, 2, 3, 4, 5, 6].map(
                                        (data, index) => {
                                            return (
                                                <option key={index} value="Iphone" className='font-normal text-sm leading-5 flex flex-col gap-4 capitalize px-5'>Iphone</option>
                                            )
                                        }
                                    )
                                }
                            </select>
                        </div>
                    </div>

                    {/* <div className=' max-w-[305px]  bg-[#EEEFF6] rounded-[10px] p-7'> */}
                    {/* choose category for desktop  */}
                    <div className=' flex-col gap-8 hidden lg:flex'>
                        <h1 className='font-bold text-lg leading-5 uppercase'>categories</h1>
                        <button className='font-bold text-[12px] leading-4 bg-white p-3 w-32 rounded-lg'> All Categories</button>
                        <h1 className='font-bold text-sm leading-4'>Cell Phones & Tablets</h1>
                        {/* category list */}
                        <ul className='font-normal text-sm leading-5 flex flex-col gap-4 capitalize px-5'>
                            <li className={`text-center cursor-pointer ${selectedCat === null ? "bg-[#01A49E] rounded-2xl p-3.5" : ""}`} >all</li>
                            {
                                category.map(
                                    (data, index) => {
                                        return (

                                            <li className={`cursor-pointer ${selectedCat === data.slug ? " bg-[#01A49E] rounded-2xl p-3.5 " : ""} text-center`} key={index} onClick={() => catHandler(data.slug)} >{data.name}   </li>



                                        )
                                    }
                                )
                            }
                        </ul>
                    </div>
                    {/* </div> */}
                </div>

                {/* right section */}
                <div className='lg:mx-3.5 lg:p-4 py-6 lg:py-0 max-w-241.75   border-b border-gray-400 '>
                    <h1 className='font-bold text-lg leading-5 uppercase'>Best seller in this category</h1>
                    <div className=' w-75 md:w-185 lg:w-185 xl:w-215'>

                        <CategorySlider product={product} />
                    </div>
                </div>
            </div>
            {/* 2nd part */}
            <div className='flex flex-wrap lg:flex-nowrap'>
                <div className=' w-full lg:max-w-76.5  '>
                    {/* 2st part product */}

                    {/* sort category section */}
                    <div className='bg-[#EEEFF6] rounded-[10px] p-7 mt-4'>
                        {/* on mobile */}
                        <div className='block lg:hidden'>
                            <div className='flex justify-between'>
                                <h1 className='font-bold text-lg leading-5 uppercase'>categories</h1>
                                <span className='font-normal text-sm leading-5'> Reset All</span>
                            </div>
                            {/* by brands */}
                            <div className='flex flex-wrap  gap-6 items-center mt-3.5'>

                                {/* by brand */}
                                <div className='w-full'>
                                    <h2 className='font-bold text-sm leading-4'>By brand </h2>
                                    <div className='w-full border border-gray-400 rounded-2xl p-3 mt-3.5 bg-[#01A49E]'>
                                        <select name="" id="" className='w-full outline-0'>
                                            <option value="rating">Choose brand </option>
                                            {
                                                brand.map(
                                                    (data, index) => {
                                                        return (
                                                            <option key={index} value="brand.3">Envato</option>

                                                        )
                                                    }
                                                )
                                            }
                                        </select>
                                    </div>
                                </div>

                                {/* by price */}
                                <div className='w-full'>
                                    <span className='font-bold text-sm leading-4'>By Price</span>
                                    <div className='w-full border border-gray-400 rounded-2xl p-3 mt-3.5 bg-[#01A49E]'>
                                        <input type="number" className='w-full outline-0 ' placeholder='Enter Price ' />
                                    </div>
                                </div>
                                {/* by rating */}
                                <div className='w-full'>
                                    <h2 className='font-bold text-sm leading-4'>By Rating</h2>
                                    <div className='w-full border border-gray-400 rounded-2xl p-3 mt-3.5 bg-[#01A49E]'>
                                        <select name="" id="" className='w-full'>
                                            <option value="rating">Choose Rating</option>
                                            {
                                                [1, 2, 3, 4, 5, 6].map(
                                                    (data, index) => {
                                                        return (
                                                            <option key={index} value="4.3">4.3</option>

                                                        )
                                                    }
                                                )
                                            }
                                        </select>
                                    </div>
                                </div>
                                {/* by screen size */}
                                <div className='w-full'>
                                    <h2 className='font-bold text-sm leading-4'>By Screen Size</h2>
                                    <div className='w-full border border-gray-400 rounded-2xl p-3 mt-3.5 bg-[#01A49E]'>
                                        <select name="" id="" className='w-full outline-0'>
                                            <option value="rating">Choose Screen Size</option>
                                            {
                                                [1, 2, 3, 4, 5, 6].map(
                                                    (data, index) => {
                                                        return (
                                                            <option key={index} value="4.3">7"3562</option>

                                                        )
                                                    }
                                                )
                                            }
                                        </select>
                                    </div>
                                </div>
                                {/* by color */}
                                <div className='w-full'>
                                    <h2 className='font-bold text-sm leading-4'>By Screen Size</h2>
                                    <div className='w-full border border-gray-400 rounded-2xl p-3 mt-3.5 bg-[#01A49E]'>
                                        <select name="" id="" className='w-full outline-0'>
                                            <option value="rating">Choose color </option>
                                            {
                                                [1, 2, 3, 4, 5, 6].map(
                                                    (data, index) => {
                                                        return (
                                                            <option key={index} value="4.3">red</option>

                                                        )
                                                    }
                                                )
                                            }
                                        </select>
                                    </div>
                                </div>
                                {/* by memory */}
                                <div className='w-full'>
                                    <h2 className='font-bold text-sm leading-4'>By memory </h2>
                                    <div className='w-full border border-gray-400 rounded-2xl p-3 mt-3.5 bg-[#01A49E]'>
                                        <select name="" id="" className='w-full outline-0'>
                                            <option value="rating">Choose memory </option>
                                            {
                                                [1, 2, 3, 4, 5, 6].map(
                                                    (data, index) => {
                                                        return (
                                                            <option key={index} value="4.3">125Gb</option>

                                                        )
                                                    }
                                                )
                                            }
                                        </select>
                                    </div>
                                </div>
                                {/* by condition */}
                                <div className='w-full'>
                                    <h2 className='font-bold text-sm leading-4'>By Conditionn </h2>
                                    <div className='w-full border border-gray-400 rounded-2xl p-3 mt-3.5 bg-[#01A49E]'>
                                        <select name="" id="" className='w-full outline-0'>
                                            <option value="rating">Choose Condition </option>
                                            {
                                                [1, 2, 3, 4, 5, 6].map(
                                                    (data, index) => {
                                                        return (
                                                            <option key={index} value="4.3">new</option>

                                                        )
                                                    }
                                                )
                                            }
                                        </select>
                                    </div>
                                </div>

                            </div>

                        </div>
                        {/* on desktop */}
                        <div className=' flex-col gap-8 hidden lg:flex'>
                            <div className='flex justify-between'>
                                <h1 className='font-bold text-lg leading-5 uppercase'>categories</h1>
                                <span onClick={clearfilters} className=' cursor-pointer font-normal text-sm leading-5'> Reset All</span>
                            </div>
                            {/* btn price color */}
                            <div className='flex flex-wrap gap-2.5'>
                                <button className='font-normal text-[13px] leading-5 bg-white pl-1.5 pr-12 py-2  rounded-lg'> Min: $45.00 </button>
                                <button className='font-normal text-[13px] leading-5 bg-white pl-1.5 pr-12 py-2  rounded-lg'> 10.9 inch  </button>
                                <button className='font-normal text-[13px] leading-5 bg-white pl-1.5 pr-12 py-2 rounded-lg'> Color: Red  </button>
                                <button className='font-normal text-[13px] leading-5 bg-white pl-1.5 pr-12 py-2  rounded-lg'> 128GB  </button>
                            </div>
                            {/* brand */}
                            <div className='flex flex-col mt-8 gap-4 border-b border-gray-400 pb-9'>
                                <h1 className='font-bold text-sm leading-4'>By Brands</h1>
                                <input type="text" name='text' className='bg-white rounded-[5px] py-2' />
                                {/* search brand section */}
                                <div className='py-3'>
                                    <ul className='flex flex-col gap-3'>
                                        {
                                            brand.map(
                                                (data, index) => {
                                                    return (

                                                        <li key={index} className='flex items-center gap-2.5'>
                                                            <span className=' h-3.5 w-3.5 px-2 rounded-[3.5px] border-gray-300 bg-amber-50 border'></span>
                                                            <div onClick={() => {
                                                                brandHandler(data.slug)
                                                            }} className='bg-white px-1  font-bold text-lg'>{data.name}</div>
                                                            <span className='font-normal text-sm leading-5 text-gray-400'>(14)</span>
                                                        </li>
                                                    )

                                                }
                                            )
                                        }

                                    </ul>

                                </div>
                            </div>
                            {/* by price */}
                            <div className='flex flex-col mt-8 gap-4 border-b border-gray-400 pb-9'>
                                <h1 className='font-bold text-sm leading-4'>By Price</h1>
                                <input type="range" name="" id="" />
                                <div>
                                    <div className='flex justify-between items-center'>

                                        <input className=' bg-white w-24  rounded-[5px]' type="number" value={min} onChange={(e) => {
                                            setMin(
                                                e.target.value)
                                        }} />
                                        -
                                        <div className=''>
                                            <input className='w-24 bg-white    rounded-[5px]' type="number" value={max} onChange={(e) => {
                                                setMax(e.target.value);
                                            }} />
                                        </div>
                                        <div onClick={priceHandler} className='bg-green-600 rounded-[5px] font-bold text-sm leading-5 text-white capitalize p-2'>go</div>
                                    </div>
                                </div>
                            </div>
                            {/* by rating */}
                            <div className='flex flex-col mt-8 gap-4 border-b border-gray-400 pb-9'>
                                <h1 className='font-bold text-sm leading-4'>By Brands</h1>


                                <div className='py-3'>
                                    <ul className='flex flex-col gap-3'>
                                        {
                                            [1, 2, 3, 4, 5].map(
                                                (data, index) => {
                                                    return (

                                                        <li key={index} className='flex items-center gap-2.5'>
                                                            <span className=' h-3.5 w-3.5 px-2 rounded-[3.5px] border-gray-300 bg-amber-50 border'></span>
                                                            <div className='bg-white px-1  font-bold text-lg'>rating</div>
                                                            <span className='font-normal text-sm leading-5 '>(14)</span>
                                                        </li>
                                                    )

                                                }
                                            )
                                        }

                                    </ul>

                                </div>
                            </div>

                            {/* by screen size */}
                            <div className='flex flex-col mt-8 gap-4 border-b border-gray-400 pb-9'>
                                <h1 className='font-bold text-sm leading-4'>By screen sizze</h1>
                                <div className='flex flex-wrap justify-between gap-y-1.5'>
                                    <div className='font-normal text-[13px] leading-5 bg-white p-2  rounded-lg'> 7” & Under </div>
                                    <div className='font-normal text-[13px] leading-5 bg-white p-2  rounded-lg'> 7.1” - 8.9” </div>
                                    <div className='font-normal text-[13px] leading-5 bg-white p-2  rounded-lg'> 9” - 10.9” </div>
                                    <div className='font-normal text-[13px] leading-5 bg-white p-2  rounded-lg'> 11” & Greater </div>
                                </div>
                            </div>
                            {/* by color */}
                            <div className='flex flex-col mt-8 gap-4 border-b border-gray-400 pb-9'>
                                <h1 className='font-bold text-sm leading-4'>By Color</h1>

                                <div>
                                    <div className='flex flex-wrap gap-3.5 items-center'>
                                        {
                                            color.map(
                                                (data, index) => {
                                                    return (
                                                        <div onClick={() => {
                                                            colorHandler(data._id)
                                                        }} key={index} style={{ background: data.colorCode }} className={`rounded-md p-4 ${selectedColor.includes(data._id) ? "border-black scale-110" : ""}`}></div>
                                                    )


                                                }
                                            )
                                        }


                                    </div>
                                </div>
                            </div>

                            {/* by  memory */}
                            <div className='flex flex-col mt-8 gap-4 border-b border-gray-400 pb-9'>
                                <h1 className='font-bold text-sm leading-4 capitalize'>By memory</h1>
                                <div className='py-3'>

                                    <ul className='grid grid-cols-2 gap-x-30 gap-y-2.5'>
                                        {
                                            [1, 2, 3, 4, 5].map(
                                                (data, index) => {
                                                    return (

                                                        <li key={index} className='flex items-center gap-1'>
                                                            <span className=' h-3.5 w-3.5 px-2 rounded-[3.5px] border-gray-300 bg-amber-50 border'></span>
                                                            <div className=' px-1  font-normal text-sm leading-'>12GB</div>
                                                            <span className='font-normal text-sm leading-5 text-gray-400'>(14)</span>
                                                        </li>
                                                    )

                                                }
                                            )
                                        }

                                    </ul>


                                </div>
                            </div>

                            {/* by condition */}
                            <div className='flex flex-col mt-8 gap-4 border-b border-gray-400 pb-9'>
                                <h1 className='font-bold text-sm leading-4 capitalize'>By condition</h1>
                                <input type="text" name='text' className='bg-white rounded-[5px] py-2' />
                                {/* search brand section */}
                                <div className='py-3'>
                                    <ul className='flex flex-col gap-3'>
                                        {
                                            [1, 2, 3, 4, 5].map(
                                                (data, index) => {
                                                    return (

                                                        <li key={index} className='flex items-center gap-1'>
                                                            <span className=' h-3.5 w-3.5 px-2 rounded-[3.5px] border-gray-300 bg-amber-50 border'></span>
                                                            <div className=' px-1  font-normal text-xm leading-6 capitalize'>open box</div>
                                                            <span className='font-normal text-sm leading-5 text-gray-400'>(14)</span>
                                                        </li>
                                                    )

                                                }
                                            )
                                        }

                                    </ul>

                                </div>
                            </div>
                        </div>
                    </div>
                    {/* cameraBanner */}
                    <div className='mt-4 w-full hidden lg:block h-80 rounded-2xl p-8 pr-20' style={{
                        backgroundImage: `url(${cameraBanner.src})`,
                        backgroundRepeat: 'no-repeat',
                        backgroundSize: 'cover'
                    }}>
                        <h5 className='font-bold text-2xl leading-7 text-white'>OKODo hero 11+
                            5K wireless</h5>
                        <p className='font-normal text-sm leading-5 text-gray-500 uppercase mt-8'>from</p>
                        <p className='font-normal text-3xl leading-9 text-[#27FD27]'>$169</p>
                    </div>
                </div>
                {/* prod 2  img*/}
                <div className='mx-3.5 p-4 w-full border-b border-gray-400 '>
                    <div className='font-bold lg:hidden text-2xl leading-6 border-b border-gray-400 pb-4 '>1 - 40 <span className='font-normal text-gray-400'>of 120 results</span></div>

                    <div className=' justify-between items-center hidden lg:flex'>
                        <div className='font-bold text-sm leading-6 '>1 - 40 <span className='font-normal text-gray-400'>of 120 results</span></div>
                        <div className='flex items-center gap-3.5'>
                            <p className='font-normal text-sm leading-6 text-[#666666]'>Show item</p>
                            <div className='flex bg-[#EEEFF6] p-2.5 rounded-[5px] gap-2.5'>
                                <span>48</span>
                                <span>24</span>
                                <span>72</span>
                            </div>
                        </div>
                        <div className='flex items-center gap-3.5'>
                            <p className='font-normal text-sm leading-6 text-[#666666]'>Show item</p>
                            <div className='flex bg-[#EEEFF6] p-2.5 rounded-[5px] gap-2.5'>
                                <select className='pr-10'>
                                    <option value="Default" className=''>Default</option>
                                </select>
                            </div>
                        </div>
                        <p className='font-normal text-sm leading-6 capitalize text-gray-400'>view as</p>
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-y-9 mt-11'>
                        {
                            product.map(
                                (data, index) => {
                                    return (

                                        <ProductCard product={data} key={index} img={samsang} />


                                    )
                                }
                            )
                        }
                    </div>


                </div>
            </div>
        </div>
    )
}

export default FileterCategory