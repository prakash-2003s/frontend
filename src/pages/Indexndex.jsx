import React from 'react'
import { Link } from "react-router-dom";
import Hero from '../components/index/Hero';
import ProductCard from '../components/index/ProductCard';
import Category from '../components/index/Category'
import Sellers from '../components/index/Sellers';
import Testimonials from '../components/index/Testimonials'
import News from '../components/index/News';

const Indexndex = () => {
  return (
    <div>
        <Hero/>
        <ProductCard/>
        <Category/>
        <Sellers/>
        <Testimonials/>
        <News/>

    </div>
  )
}

export default Indexndex