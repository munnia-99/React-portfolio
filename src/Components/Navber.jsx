import React from "react";

const Navbar = () => {
  return (
    <div>
    <nav className=" fixed top-0 w-full z-50 flex  flex-wrap bg-transparent justify-between px-15 pt-5  md:px-20 md:items-center text-white">
      
      <span className="text-3xl  font-bold mx-40 text-white">
        PortFolio
      </span>
      
      <ul className="mx-30 py-4  mt-4 font-semibold md:mt-0 md:mx-40 md:flex gap-6">
        
        <li>
          <a href="#home" className="text-2xl hover:bg-amber-600 rounded-full px-6 transition duration-300">
            Home
          </a>
        </li>

        <li>
          <a href="#about" className="text-2xl  hover:bg-amber-600 rounded-full px-6 transition duration-300">
            About
          </a>
        </li>

        <li>
          <a href="#skill" className="text-2xl hover:bg-amber-600 rounded-full px-6 transition duration-300">
            Skills
          </a>
        </li>

        <li>
          <a href="#contact" className="text-2xl hover:bg-amber-600 rounded-full px-6 transition duration-300">
            Contact
          </a>
        </li>

      </ul>
      
    </nav>
    </div>
  );
};

export default Navbar;

