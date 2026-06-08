import React from 'react'
import Link from 'next/link'

function Login() {
  return (
    <div className="max-w-md w-full mx-auto">

              <h2 className="text-2xl font-bold text-teal-500 mb-2">
                Welcome Back
              </h2>
              <p className="text-sm text-gray-500 mb-6">LOGIN TO CONTINUE</p>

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
              <div className="mb-2">
                <label className="text-sm font-medium text-gray-700">
                  Password
                </label>
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full border rounded-md px-4 py-2 mt-2 outline-none focus:border-teal-500"
                />
              </div>

              <div className="text-right mb-6">
                <Link href="#" className="text-sm text-teal-500 hover:underline">
                  Forget Password ?
                </Link>
              </div>

              {/* Button */}
              <button className="w-full bg-teal-500 text-white py-2 rounded-md hover:bg-teal-600 transition">
                LOGIN
              </button>

              {/* Signup */}
              <p className="text-center text-sm text-gray-500 mt-4">
                NEW USER ?{" "}
                <Link href="/signup" className="text-teal-500 font-medium">
                  SIGN UP
                </Link>
              </p>

            </div>
  )
}

export default Login