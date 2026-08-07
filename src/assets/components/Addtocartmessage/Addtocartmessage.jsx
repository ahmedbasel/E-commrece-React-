import React from 'react'
import { Link } from 'react-router-dom'
export default function Addtocartmessage() {
  return (
    <div>
               <section className="min-h-screen flex items-center justify-center bg-gray-100 px-6">
      <div className="text-center">

        <h1 className="text-8xl md:text-9xl font-extrabold text-indigo-600">
          Not Allowed
        </h1>

        <h2 className="mt-4 text-3xl font-bold text-gray-800">
         Please Login First
        </h2>

        <p className="mt-3 text-gray-500 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/login"
          className="inline-flex items-center gap-2 mt-8 px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition duration-300 shadow-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>

          Go TO Login
        </Link>

      </div>
    </section>
    </div>
  )
}
