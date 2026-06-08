"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { use, useEffect, useRef, useState } from "react";
import { notify } from "@/utils/utils";
import { CategoryApi, getBrand, getColor } from "@/apicall.js/api";
import Select from "react-select";
import { Editor } from 'primereact/editor';


const profile = "http://localhost:5000/productImg/";

export default function AddProduct({ id }) {
  const router = useRouter();
  const [preview, setPreview] = useState("");
  const [loading, setLoding] = useState(true)
  const [category, setCategory] = useState([]);
  const [selectColor, setSelectColor] = useState([])
  const [brand, setBrand] = useState([]);
  const [color, setColor] = useState([]);
  const [text, setText] = useState("")


  // refs
  const nameRef = useRef();
  const slugRef = useRef();
  const thumbnailRef = useRef();
  const shortDescRef = useRef();
  const longDescRef = useRef();
  const originalPriceRef = useRef();
  const discountRef = useRef();
  const finalPriceRef = useRef();
  // category
  const getData = async () => {
    const [categoryRes, brandRes, colorRes] = await Promise.all([
      CategoryApi(),
      getBrand(),
      getColor()
    ]);
    // console.log(categoryRes,brandRes,colorRes)
    setCategory(categoryRes.data?.map((cat) => ({ name: cat.name, value: cat._id })) || [])
    setBrand(brandRes.data?.map((brand) => ({ name: brand.name, value: brand._id })) || [])
    setColor(colorRes.data?.map((color) => ({ name: color.name, value: color._id })) || [])
    console.log(brand)
  }
  const colorSelect = (color) => {
    const catResponse = color.map((color) => color.value);
    setSelectColor(catResponse)

  }

  useEffect(() => {
    getData()
    if (!id) {
      setLoding(false);
      return
    }

    axios.get(`http://localhost:5000/product/edit/${id}`)
      .then(res => {
        const d = res.data.data;
        nameRef.current.value = d.name;
        slugRef.current.value = d.slug;
        shortDescRef.current.value = d.shortDescription;
        longDescRef.current.value = d.longDescription;
        originalPriceRef.current.value = d.originalPrice;
        discountRef.current.value = d.discountPrice;
        finalPriceRef.current.value = d.finalPrice;
        setPreview(d.thumbnail);
      })
      .catch(console.log);
  }, [id]);
  if (loading) return null

  function slugHandler() {
    const slug = nameRef.current.value
      .toLowerCase()
      .replace(/[^\w\s-]/g, "")
      .replace(/\s+/g, "-");
    slugRef.current.value = slug;
  }

  function calculateFinalPrice() {
    const price = originalPriceRef.current.value;
    const discount = discountRef.current.value;

    if (price && discount >= 0) {
      finalPriceRef.current.value =
        Math.round(price - (price * discount) / 100);
    }
  }

  function submitHandler(e) {
    e.preventDefault();
    const payload = new FormData();

    payload.append("name", nameRef.current.value);
    payload.append("slug", slugRef.current.value);
    payload.append("shortDescription", shortDescRef.current.value);
    payload.append("longDescription", text);
    payload.append("originalPrice", Number(originalPriceRef.current.value));
    payload.append("discountPrice", Number(discountRef.current.value));
    payload.append("finalPrice", Number(finalPriceRef.current.value));
    payload.append("colorIds", JSON.stringify(selectColor))
    //     selectColor.forEach((id) => {
    //   payload.append("colorIds[]", id);
    // });
    payload.append("categoryId", e.target.category.value)
    payload.append("brandId", e.target.brand.value)
    // console.log(Object.fromEntries(payload.entries()));
    // console.log("colorIds", JSON.stringify(selectColor))

    if (thumbnailRef.current.files[0]) {
      payload.append("thumbnail", thumbnailRef.current.files[0]);
    }


    const url = id
      ? `http://localhost:5000/product/update/${id}`
      : `http://localhost:5000/product/create`;


    const method = id ? axios.put : axios.post;



    method(url, payload)
      .then((response) => {
        console.log(response.data);
        notify(id ? "Updated" : "Created", true);
        router.push("/admin/product");
      })
      .catch((error) => {
        console.log("FULL ERROR 👉", error);

        if (error.response) {
          console.log("BACKEND ERROR 👉", error.response.data);
        } else {
          console.log("NO RESPONSE 👉", error.message);
        }
      });



  }


  function imgChangeHandler(e) {
    const file = e.target.files[0];
    if (file) setPreview(URL.createObjectURL(file));
  }

  return (
    <div className="bg-gray-100 min-h-screen p-6">
      <form onSubmit={submitHandler} className="max-w-5xl mx-auto space-y-6">

        {/* 🔹 Header */}
        <div>
          <h1 className="text-2xl font-bold">
            {id ? "Update Product" : "Add Product"}
          </h1>
        </div>

        {/* 🔹 Product Info */}
        <div className="bg-white p-5 rounded-xl shadow space-y-4">
          <h2 className="font-semibold text-lg">Product Info</h2>

          <div className="grid grid-cols-2 gap-4">
            <input
              ref={nameRef}
              onChange={slugHandler}
              placeholder="Product Name"
              className="border px-4 py-2 rounded-lg"
            />

            <input
              ref={slugRef}
              readOnly
              placeholder="Slug"
              className="border px-4 py-2 rounded-lg bg-gray-100"
            />
          </div>
        </div>

        {/* 🔹 Description */}
        <div className="bg-white p-5 rounded-xl shadow space-y-4">
          <h2 className="font-semibold text-lg ">Description</h2>

          <input
            ref={shortDescRef}
            name="shortDescription"
            placeholder="Short Description"
            className="w-full border px-4 py-2 rounded-lg"
          />
          <div className="card">
            <Editor value={text} onTextChange={(e) => setText(e.htmlValue)} style={{ height: '320px' }} />
          </div>

          
        </div>

        {/* 🔹 Pricing */}
        <div className="bg-white p-5 rounded-xl shadow space-y-4 ">
          <h2 className="font-semibold text-lg">Pricing</h2>
          <div className="grid grid-cols-3 gap-4">
            {/* original price */}
            <div >
              <h3 className="font-semibold text-lg mb-1.5">Original Price</h3>
              <input
                ref={originalPriceRef}
                type="number"
                placeholder="Original Price"
                onChange={calculateFinalPrice}
                className="border px-4 py-2 rounded-lg"
              />
            </div>

            {/* discount */}
            <div>
              <h3 className="font-semibold text-lg mb-1.5">Discount %</h3>

              <input
                ref={discountRef}
                type="number"
                placeholder="Discount %"
                onChange={calculateFinalPrice}
                className="border px-4 py-2 rounded-lg"
              />
            </div>

            {/* final price */}
            <div>
              <h3 className="font-semibold text-lg mb-1.5">Final Price</h3>

              <input
                ref={finalPriceRef}
                readOnly
                type="number"
                placeholder="Final Price"
                className="border px-4 py-2 rounded-lg bg-gray-100"
              />
            </div>


          </div>

        </div>


        {/* 🔹 category brand color */}
        <div className="bg-white p-5 rounded-xl shadow space-y-4 grid grid-cols-3 gap-4">


          <div>
            <h2 className="font-semibold text-lg">Category</h2>
            <Select
              onChange={category}
              name="category"
              options={category.map(cat => ({
                value: cat.value,
                label: cat.name
              }))

              } className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" />

          </div>
          {/* brand */}
          <div>
            <h2 className="font-semibold text-lg">Brand</h2>

            <Select
              onChange={brand}
              name="brand"
              options={brand.map(brand => ({
                value: brand.value,
                label: brand.name
              }))

              } className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" />
          </div>
          {/* color */}
          <div>
            <h2 className="font-semibold text-lg">color</h2>
            <Select
              onChange={colorSelect}
              name="color"
              isMulti
              closeMenuOnSelect={false}


              options={color.map((color) => {
                return (
                  { value: color.value, label: color.name }
                )

              })} className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500" />

          </div>

        </div>

        {/* 🔹 Media */}
        <div className="bg-white p-5 rounded-xl shadow space-y-4">
          <h2 className="font-semibold text-lg">Media</h2>

          {preview && (
            <img
              src={preview.startsWith("blob") ? preview : profile + preview}
              className="w-24 h-24 rounded object-cover"
            />
          )}

          <input type="file" ref={thumbnailRef} onChange={imgChangeHandler} />
        </div>

        {/* 🔹 Actions */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            className="px-4 py-2 border rounded-lg"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-6 py-2 bg-orange-500 text-white rounded-lg"
          >
            {id ? "Update Product" : "Create Product"}
          </button>
        </div>

      </form >
    </div >
  );
}