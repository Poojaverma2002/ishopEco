import React from 'react'
import Link from 'next/link'

function Register() {
  return (
    <div className="max-w-md w-full mx-auto">

              <h2 className="text-2xl font-bold text-teal-500 mb-2">
                Register
              </h2>
              <p className="text-sm text-gray-500 mb-6">JOIN TO US</p>

              {/* Name */}
              <div className="mb-4">
                <label className="text-sm font-medium text-gray-700">
                  Your name
                </label>
                <input
                  type="text"
                  placeholder="Jhon Deo"
                  className="w-full border rounded-md px-4 py-2 mt-2 outline-none focus:border-teal-500"
                />
              </div>

              {/* Email */}
              <div className="mb-4">
                <label className="text-sm font-medium text-gray-700">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Example@gmail.com"
                  className="w-full border rounded-md px-4 py-2 mt-2 outline-none focus:border-teal-500"
                />
              </div>

              {/* Password */}
              <div className="mb-4">
                <label className="text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full border rounded-md px-4 py-2 mt-2 outline-none focus:border-teal-500"
                />
              </div>

              {/* Confirm Password */}
              <div className="mb-6">
                <label className="text-sm font-medium text-gray-700">
                  Confirm Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full border rounded-md px-4 py-2 mt-2 outline-none focus:border-teal-500"
                />
              </div>

              {/* Button */}
              <button className="w-full bg-teal-500 text-white py-2 rounded-md hover:bg-teal-600 transition">
                REGISTER
              </button>

              {/* Login */}
              <p className="text-center text-sm text-gray-500 mt-4">
                ALREADY USER ?{" "}
                <Link href="/login" className="text-teal-500 font-medium">
                  LOGIN
                </Link>
              </p>

            </div>
  )
}

export default Register