import Image from "next/image";

export default function OrderSummary() {
  return (
    <div className="bg-gray-100 rounded-xl p-6 w-full max-w-md">

      {/* Header */}
      <div className="flex justify-between text-sm text-gray-500 border-b pb-3 mb-4">
        <span>PRODUCT</span>
        <span>SUB TOTAL</span>
      </div>

      {/* Product */}
      <div className="flex gap-4 mb-4">
        <Image
          src="/images/macbook.png"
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
  );
}
