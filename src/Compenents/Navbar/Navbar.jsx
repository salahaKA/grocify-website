import React, { useState } from "react";
import { FaHeart } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { FaSearch } from "react-icons/fa";
import { MdClose, MdOutlineMenu } from "react-icons/md";


const Navbar = () => {
  const menuItems = ["About", "Home", "Process", "Contact"];

  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => setShowMenu(!showMenu);

  return (
    <div>
      <header className="bg-white fixed top-0 right-0 left-0 z-50 shadow-lg">
        <nav className="max-w-[1400px] mx-auto px-8 md:h-[14vh] h-[12vh] flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="text-3xl font-bold">
            Gr<span className="text-orange-500 uppercase">o</span>cify
          </a>

          {/* Desktop Menu */}

          <ul className="md:flex items-center gap-x-16 hidden">
            {menuItems.map((item, index) => (
              <li key={index}>
                <a
                  href={`#${item.toLowerCase()}`}
                  className="font-semibold tracking-wider text-zinc-800 hover:text-orange-500"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>

          {/* <ul className='flex items-center gap-x-16 '>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>About</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Home</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Process</a></li>
            <li><a href='#' className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500'>Contact</a></li>
            
          </ul> */}

          {/* Nav Actions */}
          <div className="flex items-center gap-x-6">
            {/* Search Box */}
            <div className="md:flex items-center border-2 border-orange-500 rounded-full overflow-hidden hidden">
              <input
                type="text"
                name="text"
                id="text"
                placeholder="Search..."
                autoComplete="off"
                className="flex-1 h-12 px-4 text-sm text-gray-700 focus:outline-none"
              />
              <button className="bg-gradient-to-b from-orange-600 to-orange-500 w-12 h-12 flex items-center justify-center rounded-full">
                <FaSearch className="text-white text-lg" />
              </button>
            </div>

            {/* Icons */}
            <a
              href="#"
              className="text-zinc-800 text-2xl hover:text-orange-500 transition"
            >
              <FaHeart />
            </a>
            <a
              href="#"
              className="text-zinc-800 text-2xl hover:text-orange-500 transition"
            >
              <RiShoppingBag4Fill />
            </a>

            {/* responsive nav Hamburger */}
            <button
              onClick={toggleMenu}
              className="text-zinc-800 text-3xl md:hidden focus:outline-none"
            >
              {showMenu ? <MdClose /> : <MdOutlineMenu />}
            </button>

            {/* Mobile Menu */}
            {showMenu && (
              <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-md z-40 flex flex-col items-center gap-6 py-6">
                <ul className="flex flex-col gap-6 text-lg font-semibold">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <a
                        href={`#${item.toLowerCase()}`}
                        className="hover:text-orange-500"
                        onClick={toggleMenu}
                      >
                        {item}
                      </a>
                    </li>
                  ))}
                </ul>

                {/* Search Box (mobile only) */}
                <div className="flex items-center border-2 border-orange-500 rounded-full overflow-hidden w-72">
                  <input
                    type="text"
                    placeholder="Search..."
                    className="flex-1 h-12 px-4 text-sm text-gray-700 focus:outline-none"
                  />
                  <button className="bg-gradient-to-b from-orange-600 to-orange-500 w-12 h-12 flex items-center justify-center rounded-full">
                    <FaSearch className="text-white text-lg" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </nav>
      </header>
      {/* <h1>Navbar</h1> */}
    </div>
  );
};

export default Navbar;
