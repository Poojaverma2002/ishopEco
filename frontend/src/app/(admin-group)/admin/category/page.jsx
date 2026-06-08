// "use client";
import Link from 'next/link'
import React from 'react'
import { FiPlus, FiEdit2, FiTrash2 } from "react-icons/fi";
import AddUserForm from '@/app/component/admin/form';
import { CategoryApi } from '@/apicall.js/api';
import { StatusHAndler } from '@/app/component/admin/btnstatus';
import Deletebtn from '@/app/component/admin/Deletebtn';
import EditBtn from '@/app/component/admin/EditBtn';
import CatSearchBtn from '@/app/component/admin/CatSearchBtn';





export default async function UserManagement({ searchParams }) {
  const params = await searchParams
  const search = params?.search || ""
  const apiData = await CategoryApi();
  // console.log(apiData.data)

  const catData = await apiData.data
  console.log(catData, "caategory data")
  const profile = "http://localhost:5000/categoryImg/"


  const statusClasses = {
    Active: "bg-green-100 text-green-600",
    Pending: "bg-yellow-100 text-yellow-600",
    Blocked: "bg-red-100 text-red-600",
  };
  const filteredCategory = catData.filter((cat) =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="bg-white rounded-2xl shadow-md p-6">

        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-semibold text-gray-900">
              User Management
            </h1>
            <p className="text-sm text-gray-500">
              Manage users, roles and status
            </p>
          </div>
          <Link href="/admin/category/add">
            <button className="flex items-center cursor-pointer gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg font-medium">
              <FiPlus size={18} /> Add User
            </button>
          </Link>
        </div>

        {/* show by searched category */}
        <CatSearchBtn />

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-gray-600 text-sm">
                <th className="text-left px-4 py-3 rounded-l-lg">
                  Name
                </th>
                <th className="text-left px-4 py-3">Slug</th>
                <th className="text-left px-4 py-3">Image</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3 rounded-r-lg">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredCategory.length > 0 ? filteredCategory.map((user, index) => (
                <tr
                  key={index}
                  className="border-b last:border-none"
                >
                  <td className="px-4 py-4 font-medium text-gray-900">
                    {user.name}
                  </td>
                  <td className="px-4 py-4 text-gray-600">
                    {user.slug}
                  </td>
                  <td className="px-4 py-4">
                    <img className='rounded-2xl w-10 h-10' src={profile + user.image} alt="" />
                  </td>
                  <td className="px-4 py-4 flex gap-1">
                    <StatusHAndler EditUpdate={`http://localhost:5000/category/update/${user._id}`} status={user.status} flag="status" id={user._id} />
                    <StatusHAndler EditUpdate={`http://localhost:5000/category/update/${user._id}`} status={user.is_home} flag="is_home" id={user._id} />
                    <StatusHAndler EditUpdate={`http://localhost:5000/category/update/${user._id}`} status={user.is_top} flag="is_top" id={user._id} />
                    <StatusHAndler EditUpdate={`http://localhost:5000/category/update/${user._id}`} status={user.is_best} flag="is_best" id={user._id} />
                  </td>
                  <td className="px-4 py-4">
                    <div className="flex gap-2">
                      <Link href={`/admin/category/edit/${user._id}`}>
                        <EditBtn editId={user._id} /></Link>

                      <Deletebtn API={`http://localhost:5000/category/delete/${user._id}`} />

                    </div>
                  </td>
                </tr>
              )) : <tr>
                <td colSpan="5" className="text-center py-4">
                  Category Not Found
                </td>
              </tr>}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
}





