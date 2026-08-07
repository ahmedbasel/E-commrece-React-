import React, { useContext, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { usercontext } from "../../Context/Usercontext";
import { cartcontext } from "../../Context/Cartcontext";
import { useEffect } from "react";
import { initFlowbite } from "flowbite";
export default function Navbar() {
  const { userData,setUserData,islogin,setisLogin ,setCurrentToken,userName} = useContext(usercontext);
  const {cartitem,wishlistitem}=  useContext(cartcontext)
const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
   let R=useNavigate()

useEffect(() => {
  initFlowbite();
}, [islogin]);



  function logout(){
    localStorage.removeItem('token');
    localStorage.removeItem('username')
    localStorage.removeItem('email')
    setUserData(null)
    setisLogin(false)
    R('/login')
  }
  return <>
<nav className="bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100 fixed top-0 left-0 w-full z-50 transition-all">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">

        
        <NavLink to="/" className="flex items-center space-x-2 shrink-0">
          
          <span className="text-xl sm:text-2xl font-bold text-green-600 tracking-tight">
           Fresh Cart
          </span>
        </NavLink>

      
        <div className="flex items-center gap-3 md:hidden">
          {islogin && (
            <>
              <NavLink
                to="/cart"
                className="relative p-2 text-gray-700 hover:text-green-600 transition"
              >
                <i className="fa-solid fa-cart-shopping text-lg"></i>
                {cartitem?.numOfCartItems > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {cartitem?.numOfCartItems}
                  </span>
                )}
              </NavLink>

              <NavLink
                to="/Wishlist"
                className="relative p-2 text-gray-700 hover:text-green-600 transition"
              >
                <i className="fa-regular fa-heart text-lg"></i>
                {wishlistitem?.count > 0 && (
                  <span className="absolute -top-1 -right-1 bg-green-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                    {wishlistitem?.count}
                  </span>
                )}
              </NavLink>
            </>
          )}

          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
            className="inline-flex items-center p-2 w-9 h-9 justify-center text-sm text-gray-500 rounded-xl hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 transition"
          >
            <span className="sr-only">Open main menu</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 17 14">
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M1 1h15M1 7h15M1 13h15"
              />
            </svg>
          </button>
        </div>

       
        <div
          className={`${
            isMenuOpen ? "block" : "hidden"
          } w-full md:flex md:items-center md:justify-between md:flex-1 md:ml-10 absolute md:relative top-full left-0 bg-white md:bg-transparent shadow-lg md:shadow-none p-4 md:p-0 border-b md:border-0 border-gray-100`}
        >
         
          <ul className="flex flex-col md:flex-row md:items-center gap-1 md:gap-2 font-medium">
            <li>
              <NavLink
                to="/"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-green-600 bg-green-50 md:bg-transparent"
                      : "text-gray-600 hover:text-green-600 hover:bg-gray-50"
                  }`
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/products"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-green-600 bg-green-50 md:bg-transparent"
                      : "text-gray-600 hover:text-green-600 hover:bg-gray-50"
                  }`
                }
              >
                Products
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/categories"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-green-600 bg-green-50 md:bg-transparent"
                      : "text-gray-600 hover:text-green-600 hover:bg-gray-50"
                  }`
                }
              >
                Categories
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/brands"
                onClick={() => setIsMenuOpen(false)}
                className={({ isActive }) =>
                  `block py-2 px-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-green-600 bg-green-50 md:bg-transparent"
                      : "text-gray-600 hover:text-green-600 hover:bg-gray-50"
                  }`
                }
              >
                Brands
              </NavLink>
            </li>
          </ul>

         
          <div className="flex flex-col md:flex-row md:items-center gap-4 mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-gray-100">
            {islogin ? (
              <>
               
                <div className="hidden md:flex items-center gap-3">
                  <NavLink
                    to="/cart"
                    className="relative p-2 text-gray-700 hover:text-green-600 transition"
                  >
                    <i className="fa-solid fa-cart-shopping text-xl"></i>
                    {cartitem?.numOfCartItems > 0 && (
                      <span className="absolute -top-1 -right-1 bg-green-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                        {cartitem?.numOfCartItems}
                      </span>
                    )}
                  </NavLink>

                  <NavLink
                    to="/Wishlist"
                    className="relative p-2 text-gray-700 hover:text-green-600 transition"
                  >
                    <i className="fa-regular fa-heart text-xl"></i>
                    {wishlistitem?.count > 0 && (
                      <span className="absolute -top-1 -right-1 bg-green-600 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                        {wishlistitem?.count}
                      </span>
                    )}
                  </NavLink>
                </div>

              
                <div className="relative">
                  <button
                    onClick={() => setIsProfileOpen(!isProfileOpen)}
                    type="button"
                    className="flex items-center gap-2.5 w-full md:w-auto p-2 pr-3 text-sm font-semibold text-gray-800 rounded-xl md:rounded-full bg-gray-50 md:bg-transparent border border-gray-200/80 justify-between md:justify-start"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-green-600 text-white flex items-center justify-center font-bold text-sm">
                        {localStorage.getItem("username")?.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-gray-700">{userName}</span>
                    </div>
                    <i className="fa-solid fa-chevron-down text-xs text-gray-400"></i>
                  </button>

                  
                  {isProfileOpen && (
                    <div className="md:absolute right-0 mt-2 w-full md:w-56 bg-white rounded-2xl shadow-xl border border-gray-100 z-50 overflow-hidden divide-y divide-gray-100">
                      <div className="px-4 py-3 bg-gray-50/50">
                        <p className="font-semibold text-sm text-gray-900">
                          {localStorage.getItem("username")}
                        </p>
                        <p className="text-xs text-gray-500 truncate mt-0.5">
                          {localStorage.getItem("email")}
                        </p>
                      </div>

                      <ul className="py-1.5 text-sm text-gray-700 font-medium">
                        <li>
                          <Link
                            to="/addaddress"
                            onClick={() => {
                              setIsProfileOpen(false);
                              setIsMenuOpen(false);
                            }}
                            className="flex items-center gap-2.5 px-4 py-2 hover:bg-green-50 hover:text-green-600 transition"
                          >
                            <i className="fa-solid fa-location-dot text-xs w-4"></i>
                            Add address
                          </Link>
                        </li>

                        <li>
                          <Link
                            to="/useraddress"
                            onClick={() => {
                              setIsProfileOpen(false);
                              setIsMenuOpen(false);
                            }}
                            className="flex items-center gap-2.5 px-4 py-2 hover:bg-green-50 hover:text-green-600 transition"
                          >
                            <i className="fa-solid fa-map text-xs w-4"></i>
                            My address
                          </Link>
                        </li>

                        <li>
                          <Link
                            to="/updatedata"
                            onClick={() => {
                              setIsProfileOpen(false);
                              setIsMenuOpen(false);
                            }}
                            className="flex items-center gap-2.5 px-4 py-2 hover:bg-green-50 hover:text-green-600 transition"
                          >
                            <i className="fa-solid fa-user-pen text-xs w-4"></i>
                            Update data
                          </Link>
                        </li>

                        <li>
                          <Link
                            to="/updatepassword"
                            onClick={() => {
                              setIsProfileOpen(false);
                              setIsMenuOpen(false);
                            }}
                            className="flex items-center gap-2.5 px-4 py-2 hover:bg-green-50 hover:text-green-600 transition"
                          >
                            <i className="fa-solid fa-key text-xs w-4"></i>
                            Change Password
                          </Link>
                        </li>
                      </ul>

                      <div className="py-1">
                        <button
                          onClick={() => {
                            setIsProfileOpen(false);
                            setIsMenuOpen(false);
                            logout();
                          }}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 font-medium hover:bg-red-50 transition"
                        >
                          <i className="fa-solid fa-arrow-right-from-bracket text-xs w-4"></i>
                          Sign out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
                <NavLink
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-5 py-2.5 text-sm font-semibold rounded-xl border border-green-600 text-green-600 hover:bg-green-50 transition text-center"
                >
                  Login
                </NavLink>

                <NavLink
                  to="/signup"
                  onClick={() => setIsMenuOpen(false)}
                  className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-green-600 text-white hover:bg-green-700 shadow-sm transition text-center"
                >
                  Sign Up
                </NavLink>
              </div>
            )}
          </div>
        </div>

      </div>
    </nav>
  
  </>
}