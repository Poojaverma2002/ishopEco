"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { notify } from "@/utils/utils";
import { CategoryApi } from "@/apicall.js/api";
import Select from 'react-select'


const profile = "http://localhost:5000/brandImg/"

export default function BrandAdd({ id }) {
  const router = useRouter()
  // console.log(id)
  const [preview, setPriview] = useState("")
  const [category, setCategory] = useState([])
  
  // for category data
  const [selectCat, setSelectCat] = useState([])

  // category select
  const categorySelect = (category)=>{
    // console.log(category)
    const selectCategory = category.map((cat)=> cat.value)
    setSelectCat(selectCategory)


  }

  const fetchCategory = async () => {
    try {
      const res = await CategoryApi();
      // console.log(res.data,"brand data")
      setCategory(res.data)


    } catch (error) {
      console.log(error)
      setCategory([])

    }

  }
  useEffect(() => {
    fetchCategory()
    const getData = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/brand/edit/${id}`)
        // console.log(res.data)
        const data = res.data.data;
        console.log(res.data.data)
        if (nameRef.current && slugRef.current) {
          nameRef.current.value = data.name;
          slugRef.current.value = data.slug;
        }
        setPriview(data.image)

      } catch (error) {
        console.log(error)

      }
    }
    if (id) {
      getData()
    }
  }, [id])


  const nameRef = useRef();
  const slugRef = useRef();
  const imageRef = useRef();
  function slugHandler() {

    const name = nameRef.current.value;
    const slug = name.toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, "")   // remove special characters
      .replace(/\s+/g, "-")       // replace spaces with -
      .replace(/-+/g, "-");      // remove multiple -


    slugRef.current.value = slug
  }

  function submitHandler(e) {
    e.preventDefault();
    const payload = new FormData();
    payload.append("name", nameRef.current.value);
    payload.append("slug", slugRef.current.value);
    payload.append("categoryId", JSON.stringify(selectCat))
    // payload.append("image",imageRef.current.files[0]);
    if (imageRef.current.files[0]) {
      payload.append("image", imageRef.current.files[0])
    }

    if (id) {

      axios.put(`http://localhost:5000/brand/updateData/${id}`, payload).then((res) => {
        // console.log(res.data)
        router.push('/admin/brand')
      }).catch((error) => {
        console.log(error)

      })
    }
    else {
      axios.post("http://localhost:5000/brand/create", payload).then(
        (response) => {

          notify(response.data.msg, response.data.success)
          console.log(response.data)
          if (response.data.msg) {
            nameRef.current.value = "",
              slugRef.current.value = ""

          }
          router.push('/admin/brand')

        }
      ).catch(
        (error) => {
          console.log(error)
          notify("Internal Server Error", false)
        }
      )
    }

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

          {/* Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Brand Name
            </label>
            <input onChange={slugHandler}

              ref={nameRef}
              type="text"
              name="name"
              placeholder="Enter Category Name"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Slug */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Slug
            </label>
            <input
              ref={slugRef}
              readOnly
              type="text"
              name="slug"
              placeholder="Enter slug"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>


          {/* show category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <Select
            onChange={categorySelect}
              isMulti
              closeMenuOnSelect={false}


              options={category.map((cat) => {
                return (
                  { value: cat._id, label: cat.name }
                )

              })} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" />

            {/* <input
              ref={slugRef}
              readOnly
              type="text"
              name="slug"
              placeholder="Enter slug"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            /> */}
          </div>

          {/* image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image
            </label>
            {preview && (
              <img src={preview.startsWith("blob") ? preview : profile + preview}
                alt="preview" className="mb-2 rounded w-24 h-7" />
            )}
            <input
              type="file"
              name="image"
              ref={imageRef}
              accept="image/*"
              onChange={imgChangeHAndler}
              placeholder="Upload Image"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Role */}
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
              <option>Select role</option>
              <option>Admin</option>
              <option>Editor</option>
              <option>User</option>
            </select>
          </div> */}

          {/* Status */}
          {/* <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500">
              <option>Select status</option>
              <option>Active</option>
              <option>Pending</option>
              <option>Blocked</option>
            </select>
          </div> */}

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
