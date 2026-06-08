"use client"
import React, { useState } from 'react'
// import { useState } from 'react'
import { RxCross2 } from "react-icons/rx";
import { useRouter, useSearchParams } from 'next/navigation';


function CatSearchBtn() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [value, setValue] = useState(searchParams.get("search") || "")
  function inputHandler(e){
    const value = e.target.value;
    const params = new URLSearchParams(searchParams)
    params.set("search",value);
    router.push(`?${params.toString()}`)

  }
  // function for clear search
  function clearHandler (e){
    const params = new URLSearchParams(searchParams);
    // params.delete("search",value);
    setValue("")
    router.push(`/admin/category`)

  }
    
  return (
    <div className='rounded-md border flex items-center p-1 mb-1.5 w-3xs justify-between'>
    <input  type="text"  placeholder='Search By Category....' value={value}  onChange={(e)=>{
      setValue(e.target.value)
      inputHandler(e)
      }}/>
        <RxCross2 className=' cursor-pointer' onClick={clearHandler}/>
        </div>
  )
}

export default CatSearchBtn;