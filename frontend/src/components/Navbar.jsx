import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  return (
    <nav className="bg-white shadow-md w-full sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600">
            BlogApp
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link to="/" className="hover:text-blue-600 font-medium">
              Home
            </Link>
            {user && (
              <Link to="/post/new" className="hover:text-blue-600 font-medium">
                New Post
              </Link>
            )}
            {user ? (
              <>
                <Link to="/profile" className="hover:text-blue-600 font-medium">
                  {user.name}
                </Link>
                <button
                  onClick={logout}
                  className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="hover:text-blue-600 font-medium">
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                >
                  Signup
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-gray-700 focus:outline-none"
          >
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="md:hidden bg-white shadow-lg px-4 pb-4 space-y-4 animate-fadeIn">
          <Link to="/" onClick={toggleMenu} className="block font-medium hover:text-blue-600">
            Home
          </Link>
          {user && (
            <Link
              to="/post/new"
              onClick={toggleMenu}
              className="block font-medium hover:text-blue-600"
            >
              New Post
            </Link>
          )}
          {user ? (
            <>
              <Link
                to="/profile"
                onClick={toggleMenu}
                className="block font-medium hover:text-blue-600"
              >
                {user.name}
              </Link>
              <button
                onClick={() => {
                  logout();
                  toggleMenu();
                }}
                className="w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                onClick={toggleMenu}
                className="block font-medium hover:text-blue-600"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={toggleMenu}
                className="block bg-blue-600 text-white py-2 text-center rounded-lg hover:bg-blue-700"
              >
                Signup
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
