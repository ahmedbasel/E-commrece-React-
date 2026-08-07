import React from 'react'
import { Link } from 'react-router-dom'

export default function Cashdone() {
  return<>
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-5">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8 text-center">

        {/* Success Icon */}
        <div className="mx-auto mb-5 w-20 h-20 flex items-center justify-center rounded-full bg-green-100">
          <svg
            className="w-12 h-12 text-green-600"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>


        <h2 className="text-3xl font-bold text-gray-800 mb-3">
          Order Confirmed 🎉
        </h2>

        <p className="text-gray-500 mb-6 leading-relaxed">
          Your order has been placed successfully.
          <br />
          Thank you for shopping with us!
        </p>


        <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
          <p className="text-green-700 font-semibold">
            Payment Status
          </p>

          <p className="text-green-600 text-sm mt-1">
            Cash on Delivery
          </p>
        </div>


        <Link to="/"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition"
        >
          Continue Shopping
        </Link>

      </div>

    </div>
  </>
}
