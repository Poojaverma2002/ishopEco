import Image from "next/image";
import contactbanner from '../../../../public/frontendImages/login/contactbanner.png'

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-gray-100 py-6">

      
      <div className="max-w-325 mx-auto px-4">

        
        <div className="bg-white rounded-lg p-4 mb-6 text-sm text-gray-500">
          Home / Shop / <span className="font-semibold text-black">Contact</span>
        </div>

        {/* Contact Section */}
        <div className="bg-white rounded-xl shadow-sm p-6 md:p-10 mb-8">

          <h2 className="text-lg font-bold mb-2">READY TO WORK WITH US</h2>
          <p className="text-sm text-gray-500 mb-6">
            Contact us for all your questions and opinions
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Form */}
            <div className="lg:col-span-2">
              <form action="">
              <div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                <Input label="First Name" required />
                <Input label="Last Name" required />
              </div>

              <div className="mb-4">
                <Input label="Email Address" required />
              </div>

              <div className="mb-4">
                <Input label="Phone Number (Optional)" />
              </div>

              <div className="mb-4">
                <Select label="Country / Region" />
              </div>

              <div className="mb-4">
                <Input label="Subject (Optional)" />
              </div>

              <div className="mb-4">
                <Textarea label="Message" />
              </div>

              <div className="flex items-start gap-2 mb-6 text-sm text-gray-500">
                <input type="checkbox" className="mt-1" />
                <p>
                  I want to receive news and updates once in a while. By submitting, I agree to the{" "}
                  <span className="text-teal-500 cursor-pointer">Terms & Conditions</span>
                </p>
              </div>

              <button className="bg-teal-500 text-white px-6 py-2 rounded-md hover:bg-teal-600 transition">
                SEND MESSAGE
              </button>
              </div>
              </form>

            </div>

            {/* Office Info */}
            <div className="bg-gray-50 rounded-lg p-6 space-y-6">

              <div>
                <h4 className="font-semibold mb-2">UNITED STATES (HEAD QUATER)</h4>
                <p className="text-sm text-gray-500">
                  152 Thatcher Road St, Manhattan, 10463, US
                </p>
                <p className="text-sm text-gray-500 mt-1">(+025) 3886 25 16</p>
                <p className="text-sm text-teal-500 mt-1 cursor-pointer">
                  hello@swatechmart.com
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">UNITED KINGDOM (BRANCH)</h4>
                <p className="text-sm text-gray-500">
                  12 Buckingham Rd, Thornthwaite, HG3 4TY, UK
                </p>
                <p className="text-sm text-gray-500 mt-1">(+718) 895-3530</p>
                <p className="text-sm text-teal-500 mt-1 cursor-pointer">
                  contact@swatechmart.co.uk
                </p>
              </div>

              {/* Social Icons */}
              <div className="flex gap-3 pt-2">
                <SocialIcon>🐦</SocialIcon>
                <SocialIcon>📘</SocialIcon>
                <SocialIcon>📸</SocialIcon>
                <SocialIcon>▶️</SocialIcon>
                <SocialIcon>📌</SocialIcon>
              </div>

              {/* Bottom Image */}
        

        

            <div className="rounded-lg overflow-hidden">
              <Image
                src={contactbanner}
                alt="Contact"
                className=" object-cover"
              />
            </div>

          

            </div>
          </div>

          
        </div>

        {/* Google Map */}
        <div className="bg-white rounded-xl shadow-sm p-4">
          <h3 className="font-bold mb-4">FIND US ON GOOGLE MAP</h3>

          <div className="w-full h-[400px] rounded-lg overflow-hidden">
            <iframe
              src="https://www.google.com/maps?q=Chiesa%20di%20San%20Francesco&output=embed"
              className="w-full h-full border-0"
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>

      </div>
    </div>
  );
}

/* Reusable Components */

function Input({ label, required }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1 block">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input className="w-full border rounded-md px-4 py-2 outline-none focus:border-teal-500" />
    </div>
  );
}

function Textarea({ label }) {
  return (
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1 block">
        {label}
      </label>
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
    <div>
      <label className="text-sm font-medium text-gray-700 mb-1 block">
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

function SocialIcon({ children }) {
  return (
    <div className="w-9 h-9 rounded-full bg-white shadow flex items-center justify-center cursor-pointer hover:bg-teal-500 hover:text-white transition">
      {children}
    </div>
  );
}
