import React from "react";
import { Link } from "react-router-dom";
export default function News() {
  return (
    <section className="bg-gray-100 py-20 px-6 ">
      <div className="max-w-3xl mx-auto text-center">

        <p className="text-yellow-500 tracking-[0.3em] text-sm font-semibold mb-4">
          NEWSLETTER
        </p>

        <h2 className="text-3xl md:text-5xl font-serif font-semibold text-gray-900 mb-6">
          Stay in the Loop
        </h2>

        <p className="text-gray-500 mb-10 text-sm md:text-base">
          Subscribe to receive updates on new arrivals, exclusive offers, and
          styling tips.
        </p>

        <form className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full sm:w-96 px-6 py-4 rounded-full bg-gray-200 text-gray-700 outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <Link
            to="/*"
            className="px-8 py-4 rounded-full bg-yellow-500 hover:bg-yellow-600 text-black font-semibold transition"
          >
            Subscribe
          </Link>
        </form>

      </div>
    </section>
  );
}