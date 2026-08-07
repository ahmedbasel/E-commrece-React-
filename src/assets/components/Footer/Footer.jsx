import React from 'react'

export default function Footer() {
  return<>
  

<footer className="bg-white border-t border-gray-200 mt-16">
  <div className="max-w-screen-xl mx-auto px-6 py-10">
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

      {/* Logo & Description */}
      <div>
        <div className="flex items-center gap-3 mb-4">
          
          <h2 className="text-2xl font-bold text-green-600">
            Fresh Cart
          </h2>
        </div>

        <p className="text-gray-600 text-sm leading-6 mb-5">
          Fresh groceries delivered to your doorstep with the best quality
          and unbeatable prices.
        </p>

        <div className="flex gap-4 text-2xl text-gray-500">
          <a href="#" className="hover:text-green-600 transition">
            <i className="fab fa-facebook-f"></i>
          </a>

          <a href="#" className="hover:text-green-600 transition">
            <i className="fab fa-instagram"></i>
          </a>

          <a href="#" className="hover:text-green-600 transition">
            <i className="fab fa-twitter"></i>
          </a>

          <a href="#" className="hover:text-green-600 transition">
            <i className="fab fa-linkedin-in"></i>
          </a>
        </div>
      </div>

      {/* Shop */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Shop Categories
        </h3>

        <ul className="space-y-3 text-gray-600">
          <li><a href="#" className="hover:text-green-600">Vegetables & Fruits</a></li>
          <li><a href="#" className="hover:text-green-600">Beverages</a></li>
          <li><a href="#" className="hover:text-green-600">Meat & Seafood</a></li>
          <li><a href="#" className="hover:text-green-600">Bakery</a></li>
          <li><a href="#" className="hover:text-green-600">Dairy & Eggs</a></li>
        </ul>
      </div>

      {/* Support */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Support
        </h3>

        <ul className="space-y-3 text-gray-600">
          <li><a href="#" className="hover:text-green-600">About Us</a></li>
          <li><a href="#" className="hover:text-green-600">Contact</a></li>
          <li><a href="#" className="hover:text-green-600">Help Center</a></li>
          <li><a href="#" className="hover:text-green-600">Terms & Conditions</a></li>
          <li><a href="#" className="hover:text-green-600">Privacy Policy</a></li>
        </ul>
      </div>

      {/* App & Payment */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          Download App
        </h3>

        <p className="text-gray-600 text-sm mb-4">
          Download our app for the best shopping experience.
        </p>

        <div className="flex flex-col gap-3 mb-6">
          <img
            src="https://freshcart.codescandy.com/assets/images/appbutton/appstore-btn.svg"
            alt="App Store"
            className="w-40 cursor-pointer"
          />

          <img
            src="https://freshcart.codescandy.com/assets/images/appbutton/googleplay-btn.svg"
            alt="Google Play"
            className="w-40 cursor-pointer"
          />
        </div>

        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Payment Methods
        </h3>

        <div className="flex gap-4 text-3xl text-gray-500">
          <i className="fa-brands fa-cc-visa"></i>
          <i className="fa-brands fa-paypal"></i>
          <i className="fa-solid fa-wallet"></i>
        </div>
      </div>

    </div>

    <hr className="my-8 border-gray-200" />

    <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-sm text-gray-500">
      <p>© 2026 Fresh Cart. All Rights Reserved.</p>

      <div className="flex gap-6">
        <span>Egypt</span>
        <span>English</span>
      </div>
    </div>
  </div>
</footer>

  </>
}
