import Image from "next/image";
import macboolapy from '../../../../public/frontendImages/macboolapy.png'
export default function CheckoutPage() {
  return (
    <div className="max-w-325 mx-auto px-4 bg-gray-100 py-6">


      <div className="">


        <div className="bg-white rounded-lg p-4 mb-6 text-sm text-gray-500">
          Home / pages / <span className="font-semibold text-black">checkout</span>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-10">

          <h2 className="font-bold text-lg mb-6">CHECKOUT</h2>

          {/* Info Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <InfoBox text="Returning customer? Click here to login" />
            <InfoBox text="Have a coupon? Click here to enter your code" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

            {/* Billing Form */}
            <div className="lg:col-span-2">
              <form action="">

              <div>

                <h3 className="font-semibold mb-4">Billing Detail</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <Input label="First Name" required />
                  <Input label="Last Name" required />
                </div>

                <Input label="Company Name (Optional)" />
                <Select label="Country / Region" />
                <Input label="Street Address" placeholder="House number and street name" />
                <Input label="Apartment, suite, unit etc. (Optional)" />
                <Input label="Town / City" />
                <Select label="State / County" />
                <Input label="Zip Code" />
                <Input label="Phone Number" />
                <Input label="Email Address" />

                <div className="flex items-center gap-2 my-4">
                  <input type="checkbox" />
                  <span className="text-sm">Create an account?</span>
                </div>

                <h3 className="font-semibold mt-8 mb-4">Additional Information</h3>
                <Textarea label="Order Notes (Optional)" />

              </div>
              </form>
               </div>
               <div>
   {/* Order Summary */}
              <form action="" className="">
              <div className="w-[504px] bg-gray-100 rounded-xl p-6 w-full max-w-md">

                {/* Header */}
                <div className="flex justify-between text-sm text-gray-500 border-b pb-3 mb-4">
                  <span>PRODUCT</span>
                  <span>SUB TOTAL</span>
                </div>

                {/* Product */}
                <div className="flex gap-4 mb-4">
                  <Image
                    src={macboolapy}
                    alt="Macbook"
                    width={60}
                    height={60}
                    className="rounded"
                  />
                  <div className="flex-1">
                    <p className="font-medium">Pinnaeple Macbook Pro 2022</p>
                    <p className="text-sm text-gray-500">M1 / 512GB</p>
                    <p className="text-sm text-gray-500">x 3</p>
                  </div>
                </div>

                {/* Shipping */}
                <div className="flex justify-between text-sm border-b pb-3 mb-4">
                  <span>Worldwide Standard Shipping Free</span>
                  <span className="text-red-500">+ $9.50</span>
                </div>

                {/* Total */}
                <div className="flex justify-between items-center mb-6">
                  <span className="font-semibold text-lg">Order Total</span>
                  <span className="text-green-600 font-bold text-lg">$1,746.50</span>
                </div>

                {/* Payment Methods */}
                <div className="space-y-4 mb-6">

                  <label className="flex items-start gap-3 cursor-pointer">
                    <input type="radio" name="payment" defaultChecked className="mt-1" />
                    <div>
                      <p className="font-medium">Direct Bank Transfer</p>
                      <p className="text-sm text-gray-500">
                        Make your payment directly into our bank account. Please use your Order ID as the payment reference.
                        Your order will not be shipped until the funds have cleared in our account.
                      </p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="payment" />
                    <span className="font-medium">Cash on Delivery</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input type="radio" name="payment" />
                    <span className="font-medium">
                      Paypal{" "}
                      <span className="text-blue-500 underline cursor-pointer">
                        What’s Paypal?
                      </span>
                    </span>
                  </label>
                </div>

                {/* Button */}
                <button className="w-full bg-teal-500 text-white py-3 rounded-lg hover:bg-teal-600 transition">
                  PLACE ORDER
                </button>

              </div>
              </form>
               </div>


           

           
          </div>
        </div>
      </div>
    </div>
  );
}

/* Reusable Components */

function Input({ label, required, placeholder }) {
  return (
    <div className="mb-4">
      <label className="block text-sm mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        placeholder={placeholder}
        className="w-full border rounded-md px-4 py-2 outline-none focus:border-teal-500"
      />
    </div>
  );
}

function Textarea({ label }) {
  return (
    <div>
      <label className="block text-sm mb-1">{label}</label>
      <textarea
        rows="4"
        className="w-full border rounded-md px-4 py-2 outline-none focus:border-teal-500"
        placeholder="Note about your order, eg. special note for delivery"
      ></textarea>
    </div>
  );
}

function Select({ label }) {
  return (
    <div className="mb-4">
      <label className="block text-sm mb-1">
        {label} <span className="text-red-500">*</span>
      </label>
      <select className="w-full border rounded-md px-4 py-2 outline-none focus:border-teal-500">
        <option>United States (US)</option>
        <option>United Kingdom (UK)</option>
        <option>India</option>
      </select>
    </div>
  );
}

function InfoBox({ text }) {
  return (
    <div className="bg-gray-100 rounded-md p-4 text-sm">
      {text.split("Click")[0]}
      <span className="text-red-500 cursor-pointer">Click{text.split("Click")[1]}</span>
    </div>
  );
}
