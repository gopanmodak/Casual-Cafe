import React from "react";
import { NavLink } from "react-router-dom";

import logo from "../../assets/cup group.png";

const Navbar = () => {
  return (
    <>
      <div className="navbar bg-base-100  shadow-sm sticky top-0 z-10 backdrop-blur-4xl ">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <NavLink to="/">Home</NavLink>
              </li>
              <li>
                <NavLink to="/product">Product</NavLink>
              </li>

              <li>
                <NavLink to="/about">About Us</NavLink>
              </li>
              <li>
                <NavLink to="/favourite">Favourite</NavLink>
              </li>
            </ul>
          </div>
          <a className="flex gap-2 text-xl mx-20">
            <img src={logo} alt="" />
            <p className="text-amber-900 font-bold text-2xl">Casual Café</p>
          </a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
                <NavLink to="/">Home</NavLink>
              </li>
            <li>
              <NavLink to="/product">Product</NavLink>
            </li>

            <li>
              <NavLink to="/about">About Us</NavLink>
            </li>
            <li>
              <NavLink to="/favourite">Favourite</NavLink>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <a className="btn">Button</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;
