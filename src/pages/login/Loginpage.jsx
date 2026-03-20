import React from "react";
import { Link } from "react-router-dom";

export default function Loginpage() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-6">
      <div className="w-full max-w-md text-center">
        <h1 className="text-4xl font-serif font-bold mb-6">
          LUX<span className="text-yellow-500">ORA</span>
        </h1>

        <h2 className="text-2xl md:text-3xl font-semibold mb-2">
          Welcome Back
        </h2>
        <p className="text-gray-500 mb-8">Sign in to your account</p>

        <form className="space-y-5">
          <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-4 py-3 mb-8 rounded-xl border border-gray-300 bg-white outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <Link
            to="/cart"
            className="px-8 py-3 sm:px-12 sm:py-4 md:px-20 md:py-5 lg:px-32 lg:py-5 rounded-full bg-black text-yellow-400 font-semibold text-lg hover:bg-gray-900 transition duration-300 shadow-md flex items-center justify-center">
            Sign In
          </Link>
        </form>

        <p className="text-gray-500 mt-8 text-sm">
          Don't have an account?
          <span className="text-yellow-500 font-medium cursor-pointer">
            <a href="/loginpage1"> Sign Up</a>
          </span>
        </p>
      </div>
    </div>
  );
}
