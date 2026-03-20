import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-black text-yellow-500 ">
      <div className="max-w-7xl me-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <h2 className="text-2xl font-serif font-bold tracking-widest mb-6">
              LUXORA
            </h2>
            <p className="text-sm leading-6 text-yellow-500/80 max-w-xs">
              Redefining luxury fashion with timeless elegance and modern craftsmanship.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6 uppercase">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm text-yellow-500/80">
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  Shop
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  About
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6 uppercase">
              Customer Care
            </h3>
            <ul className="space-y-3 text-sm text-yellow-500/80">
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  Size Guide
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-yellow-400 transition">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold tracking-widest mb-6 uppercase">
              Stay Connected
            </h3>
            <p className="text-sm text-yellow-500/80 mb-6 max-w-xs">
              Subscribe for exclusive offers and new arrivals.
            </p>
            <button className="bg-yellow-500 text-black px-6 py-2 rounded-xl font-semibold hover:bg-yellow-400 transition">
              Join
            </button>
          </div>

        </div>

        <div className="mt-16 text-center text-sm text-yellow-500/70">
          © 2026 LUXORA. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer