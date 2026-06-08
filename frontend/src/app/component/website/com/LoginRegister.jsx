import Image from "next/image";
import Link from "next/link";
import loginbanner from '../../../../../public/frontendImages/login/loginbanner.png'
// import Login from "@/app/component/website/com/Login";

export default function LoginPage({login}) {
  return (
    <div className="min-h-screen bg-gray-100 py-6">

      
      <div className="max-w-325 mx-auto px-4">

        {/* Breadcrumb */}
        <div className="bg-white rounded-lg p-4 mb-6 text-sm text-gray-500">
          Home / pages / <span className="font-semibold text-black">login</span>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-10">

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

            {/* Left img */}
            <div className="flex justify-center">
              <Image
                src={loginbanner}
                alt="Login Illustration"
                width={450}
                height={350}
                className="w-full max-w-md"
              />
            </div>

            {/* Right Form */}
            {/* <Login/> */}
            <aside>{login}</aside>
          </div>
        </div>
      </div>
    </div>
  );
}
