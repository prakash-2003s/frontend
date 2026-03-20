import React from "react";
import { Link } from "react-router-dom";
import Cards from '../card/Cards'
const Sellers = () => {
    return (
    <div>
    <div className="text-center mb-4 mt-20">
        <p className="text-yellow-500 tracking-widest text-sm font-semibold uppercase">
            Most Popular
        </p>
        <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">
            Best Sellers
        </h2>
    </div>
        <Cards />
    </div>
);
};

export default Sellers;
