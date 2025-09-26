import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jfif";
const Navbar = () => {
  return (
    <div className="navbar bg-black text-white px-6 shadow-md">
      {/* Left: Logo / Brand */}
      <div className="flex-1 flex item-center gap-5 mt-3">
        <div className="w-12 h-12 rounded-full overflow-hidden bg-white flex items-center justify-center">
          <img
            src={logo}
            alt="Marine-logo"
            className="w-10 h-10 object-cover items-center"
          />
        </div>
        <Link to="/" className="flex items-center text-2xl font-bold ">
          Marine Biodiversity 🌊
        </Link>
      </div>

      {/* Right: Links */}
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/services">Services</Link>
          </li>
          <li>
            <Link to="/about">About</Link>
          </li>
          <li>
            <Link to="/blog">Blog</Link>
          </li>
          <li>
            <Link to="/contact">Contact</Link>
          </li>
        </ul>
        <button className="btn btn-primary ml-3">Donate</button>
      </div>
    </div>
  );
};

export default Navbar;
