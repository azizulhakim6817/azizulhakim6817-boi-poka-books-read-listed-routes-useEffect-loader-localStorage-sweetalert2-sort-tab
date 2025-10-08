import { Link } from "react-router";
import ThemController from "../component/ThemController/ThemController";

const Navbar = () => {
  const links = (
    <>
      <Link to="/">
        <li className="m-2 font-semibold  dark:text-white">Home</li>
      </Link>
      <Link to="/read-list">
        <li className="m-2 font-semibold dark:text-white">Read Listed</li>
      </Link>
      <Link to="/about">
        <li className="m-2 font-semibold dark:text-white">About</li>
      </Link>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm rounded-md">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-8 w-8"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />{" "}
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link className="flex gap-2 justify-center items-center">
          <img
            className="w-10 h-8 cursor-pointer"
            src="images/book.ico"
            alt=""
          />
          <h1 className="font-bold text-2xl hidden md:block">LIBRARY</h1>
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        <ThemController />
        <Link className=" btn btn-success ml-4 font-bold text-white">
          Sign in
        </Link>
        <Link className="hidden lg:flex items-center justify-center btn btn-info ml-4 font-bold text-white">
          Sign up
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
