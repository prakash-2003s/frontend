import React from 'react'
import { Link } from 'react-router-dom'
import Cards from '../card/Cards'
const ProductCard = () => {
  return (
    <div>
      <div className="  text-center mb-4 mt-20">
          <p className="text-yellow-500 tracking-widest text-sm font-semibold uppercase">
            Curated For You
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">
            Featured Collection
          </h2>
        </div>
      <Cards/>
      <Link 
        to="/shop" 
        className="mx-155 hover:text-yellow-400 mt-12">ViewAllProducts</Link>
      
    </div>
  )
}

export default ProductCard