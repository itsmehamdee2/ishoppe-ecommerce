import { useState } from "react";
import { HamburgerIcon, LogIn, X } from "lucide-react";

const Navbar = () => {
  const [isOpen, setisMenu] = useState(false);
  const toggleMenu = !isOpen;
  return (
    <nav>
      <div className="flex justify-between w-full  overflow-hidden shadow-[0_0_10px_black] items-center ">
        <div className="flex py-3 px-10">
          <img className="h-auto w-18 object-cover" src="/src/pics/logo.svg" />
        </div>
        {!isOpen && (
          <div className="cursor-pointer px-5 md:hidden" onClick={toggleMenu}>
            <HamburgerIcon />
          </div>
        )}
        {isOpen && (
          <div className="cursor-pointer px-5 md:hidden" onClick={toggleMenu}>
            <X />{" "}
          </div>
        )}

        {isOpen ? (
          <div className="flex flex-col fixed overflow-hidden top-0 right-0 z-999 bg-amber-100 justify-center items-center  py-3">
            {" "}
            <a
              className="hover:scale-105 hover:text-gray-300 duration-300 transition-all"
              href="#"
            >
              HOME
            </a>
            <a
              className="hover:scale-105 hover:text-gray-300 duration-300 transition-all"
              href="#about"
            >
              ABOUT
            </a>
            <a
              className="hover:scale-105 hover:text-gray-300 duration-300 transition-all"
              href="#products"
            >
              PRODUCTS
            </a>
            <a
              className="hover:scale-105 hover:text-gray-300 duration-300 transition-all"
              href="#contact"
            >
              CONTACT
            </a>
            <button className=" ">
              {" "}
              <LogIn className="cursor-pointer" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col fixed overflow-hidden top-0 right-[-150%] z-999 bg-amber-100 justify-center items-center   py-3"></div>
        )}

        {/* {desktop} */}
        <div className="md:flex  justify-center items-center hidden gap-10  py-3">
          <a
            className="hover:scale-110 hover:text-gray-300 duration-300 transition-all"
            href=""
          >
            HOME
          </a>
          <a
            className="hover:scale-110 hover:text-gray-300 duration-300 transition-all"
            href=""
          >
            ABOUT
          </a>
          <a
            className="hover:scale-110 hover:text-gray-300 duration-300 transition-all"
            href=""
          >
            PRODUCTS
          </a>
          <a
            className="hover:scale-110 hover:text-gray-300 duration-300 transition-all"
            href=""
          >
            CONTACT
          </a>
        </div>
        <div className="overflow-hidden md:flex hidden items-center justify-center">
          <span className="px-2">Login </span>
          <button className=" ">
            {" "}
            <LogIn className="cursor-pointer" />
          </button>
        </div>
        {/* {mobile} */}
      </div>
    </nav>
  );
};

export default Navbar;
