import React from 'react'
import { Link } from "react-router-dom";
import Shopproduct from '../components/shops/Shopproduct'
import Shopcontent from '../components/shops/Shopcontent'
const Shop = () => {
  return (
    <div>
      <Shopproduct/>
      <Shopcontent/>
    </div>
  )
}

export default Shop