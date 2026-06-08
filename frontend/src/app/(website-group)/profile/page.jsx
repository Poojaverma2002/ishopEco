import Image from "next/image";
import profile from '../../../../public/frontendImages/login/profile.jpg'

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-gray-100 py-6">

      {/* 1300px Wrapper */}
      <div className="max-w-325 mx-auto px-4">

        {/* Breadcrumb */}
        <div className="bg-white rounded-lg p-4 mb-6 text-sm text-gray-500">
          Home / pages / <span className="font-semibold text-black">profile</span>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-10">

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">

            {/* Sidebar */}
            <div className="lg:col-span-1 bg-gray-50 rounded-lg p-6">

              <div className="flex flex-col  text-center mb-6">
                <Image
                  src={profile}
                  alt="User Avatar"
                  className="rounded-lg mb-3 mx-auto"
                />
                <h3 className="font-semibold md:text-center">Mark Cole</h3>
                <p className="text-sm text-gray-500 md:text-center">swoo@gmail.com</p>
              </div>

              <div className="space-y-3">
                <MenuItem active text="Account info" />
                <MenuItem text="My order" />
                <MenuItem text="My address" />
                <MenuItem text="Change password" />
              </div>
            </div>

            {/* Account Info */}
            <div className="lg:col-span-3">

              <h2 className="text-xl font-bold mb-6">Account Info</h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <Input label="First Name" defaultValue="Mark" />
                <Input label="Last Name" defaultValue="Cole" />
              </div>

              <div className="mb-6">
                <Input label="Email Address" defaultValue="swoo@gmail.com" />
              </div>

              <div className="mb-8">
                <Input label="Phone Number (Optional)" defaultValue="+1 0231 4554 452" />
              </div>

              <button className="bg-teal-500 text-white px-8 py-2 rounded-md hover:bg-teal-600 transition">
                SAVE
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Reusable Components */

function MenuItem({ text, active }) {
  return (
    <div
      className={`flex justify-between items-center px-4 py-3 rounded-md cursor-pointer
      ${active ? "bg-teal-500 text-white" : "bg-white hover:bg-gray-100"}`}
    >
      <span>{text}</span>
      <span>→</span>
    </div>
  );
}

function Input({ label, defaultValue }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1 block">
        {label} <span className="text-red-500">*</span>
      </label>
      <input
        defaultValue={defaultValue}
        className="w-full border rounded-md px-4 py-2 outline-none focus:border-teal-500"
      />
    </div>
  );
}
