import { Search, User, Heart, ShoppingBag, Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          <div className="flex items-center">
            <h1 className="text-2xl font-serif tracking-widest">
              <span className="text-black">LUX</span>
              <span className="text-yellow-500">ORA</span>
            </h1>
          </div>

          <nav className="hidden md:flex items-center space-x-10">
            <Link to="/" className="text-yellow-500 font-medium">HOME</Link>
            <Link to="/shop" className="text-gray-600 hover:text-black transition">SHOP</Link>
            <a href="#" className="text-gray-600 hover:text-black transition">CATEGORIES</a>
            <a href="#" className="text-gray-600 hover:text-black transition">ABOUT</a>
          </nav>

          <div className="hidden md:flex items-center space-x-6 text-gray-700">
            <Search className="w-5 h-5 cursor-pointer hover:text-black transition" />
            <Link to="/login">
              <User className="w-5 h-5 cursor-pointer hover:text-black transition" />
            </Link>
            <Heart className="w-5 h-5 cursor-pointer hover:text-black transition" />
            <Link to="/cart">
              <ShoppingBag className="w-5 h-5 cursor-pointer hover:text-black transition" />
            </Link>
            </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)}>
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>

        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-4">
            <Link to="/" className="block text-yellow-500 font-medium">HOME</Link>
            <Link to="/shop" className="block text-gray-600 hover:text-black">SHOP</Link>
            <a href="#" className="block text-gray-600 hover:text-black">CATEGORIES</a>
            <a href="#" className="block text-gray-600 hover:text-black">ABOUT</a>

            <div className="flex space-x-6 pt-4 border-t border-gray-200 text-gray-700">
              <Search className="w-5 h-5" />
              <User className="w-5 h-5" />
              <Heart className="w-5 h-5" />
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}