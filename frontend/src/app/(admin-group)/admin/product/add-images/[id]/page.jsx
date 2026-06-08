"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { notify } from "@/utils/utils";
import { CategoryApi, getProduct } from "@/apicall.js/api";
import Select from 'react-select'
import { useParams } from "next/navigation";
import { Images } from "lucide-react";
import { FcRemoveImage } from "react-icons/fc";


const profile = "http://localhost:5000/productImg/otherImg/"

export default function ImageAdd() {
  const router = useRouter()
  const params = useParams();
  const id = params.id


  console.log(id)
  const [preview, setPriview] = useState("")
  const [product, setProduct] = useState(null)

  // for category data
  // const [selectCat, setSelectCat] = useState([])

  // category select
  // const categorySelect = (category)=>{
  //   // console.log(category)
  //   const selectCategory = category.map((cat)=> cat.value)
  //   setSelectCat(selectCategory)


  // }

  // const fetchProduct = async () => {
  //   try {
  //     const res = await getProduct();
  //     // console.log(res.data,"brand data")
  //     setProduct(res.data)


  //   } catch (error) {
  //     console.log(error)
  //     setProduct([])

  //   }

  // }
  // console.log(product)
  useEffect(() => {
    if (!id) {
      console.log("product id not coming")
      return
    }
    const getData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/product/edit/${id}`)
        console.log(res.data)
        const data = res.data.data;
        console.log(res.data.data)

        setPriview(data.thumbnail)
        setProduct(data)

      } catch (error) {
        console.log(error)

      }
    }
    if (id) {
      getData()
    }
  }, [id])

  const imageRef = useRef();

 async function removeImgHandler(images_name) {
   await axios.put(`http://localhost:5000/product/remove-img/${id}`, {images_name:images_name}).then((response) => {
      // console.log(res.data)
      router.refresh()
      notify(response.data.msg, response.data.success)

      

    }).catch((error) => {
      console.log(error)
      notify("Image not deleted succesfully", false)

    })
  }



  function submitHandler(e) {
    e.preventDefault();
    const payload = new FormData();
    console.log(e.target.image.files)
    for (let image of e.target.image.files) {
      payload.append("images", image)
    }

    axios.post(`http://localhost:5000/product/add-images/${id}`, payload).then(
      (response) => {

        notify(response.data.msg, response.data.success)
        console.log(response.data)

        router.push('/admin/product')

      }
    ).catch(
      (error) => {
        console.log(error)
        notify("Internal Server Error", false)
      }
    )
    // }

  }


  function imgChangeHAndler(e) {
    const file = e.target.files[0];
    if (file) {
      const previewUrl = URL.createObjectURL(file);
      setPriview(previewUrl);


    }
  }

  return (

    <div className=" flex items-center bg-gray-400 justify-center p-7   ">
      <div className="bg-white w-full  shadow-lg p-6 h-[100vh]">

        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Add New Brand
          </h2>
          <p className="text-sm text-gray-500">
            Fill the details to add new brand
          </p>
        </div>

        {/* Form */}
        <form onSubmit={submitHandler} className="space-y-4">
          {/* image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image
            </label>

            {/* {preview && (
              <img src={preview.startsWith("blob") ? preview : profile + preview}
                alt="preview" className="mb-2 rounded w-24 h-7" />
            )} */}
            <div className=" flex gap-2.5">
              {
                product?.images?.map((img,index) => {
                  return (
                    <div key={index} className=" relative">
                      <img src={profile + img}
                        alt="preview" className="mb-2 rounded w-24 h-14" />
                        <FcRemoveImage onClick={()=>{
                          removeImgHandler(img)
                        }}
                          className=" absolute right-0 top-0 cursor-pointer  "/>
                    </div>
                  )
                })
              }
            </div>
            <input
              type="file"
              name="image"
              multiple
              ref={imageRef}
              accept="image/*"
              // onChange={imgChangeHAndler}
              placeholder="Upload Image"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>


          {/* Actions */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              className="px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-orange-500 text-white font-medium hover:bg-orange-600"
            >
              {id ? "Update Brand" : "Add Brand"}
            </button>
          </div>
        </form>
      </div>
    </div>

  );
}
