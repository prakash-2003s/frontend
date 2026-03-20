import { useState } from "react";
import { Heart, ShoppingBag, Star } from "lucide-react";

const categories = [
  "All",
  "Dresses",
  "Jackets",
  "Accessories",
  "Shoes",
  "Tops",
  "Bottoms",
];

const products = [
  {
    id: 1,
    name: "Silk Noir Blazer",
    price: 349,
    oldPrice: 449,
    rating: 4,
    reviews: 124,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0",
  },
  {
    id: 2,
    name: "Cashmere Wrap Coat",
    price: 599,
    rating: 4,
    reviews: 89,
    image: "https://images.unsplash.com/photo-1542060748-10c28b62716f",
  },
  {
    id: 3,
    name: "Velvet Evening Dress",
    price: 279,
    oldPrice: 350,
    rating: 4,
    reviews: 203,
    badge: "New",
    image: "https://images.unsplash.com/photo-1503341504253-dff4815485f1",
  },
  {
    id: 4,
    name: "Gold Chain Handbag",
    price: 189,
    rating: 4,
    reviews: 67,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
  },
  {
    id: 5,
    name: "Luxury Heels",
    price: 220,
    rating: 4,
    reviews: 102,
    image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
  },
  {
    id: 6,
    name: "Minimal Leather Bag",
    price: 199,
    rating: 4,
    reviews: 58,
    image: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7",
  },
  {
    id: 7,
    name: "Designer Sunglasses",
    price: 120,
    rating: 4,
    reviews: 91,
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
  },
  {
    id: 9,
    name: "Modern Black Jacket",
    price: 340,
    rating: 4,
    reviews: 110,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
  },
  {
    id: 10,
    name: "Premium Sneakers",
    price: 210,
    rating: 4,
    reviews: 77,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
  },
  {
    id: 12,
    name: "Minimal Tote Bag",
    price: 170,
    rating: 4,
    reviews: 88,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
  },
];

export default function ShopContent() {
  const [active, setActive] = useState("All");

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">

      <div className="flex flex-wrap justify-between items-center mb-8 gap-4">

        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm transition
              ${
                active === cat
                  ? "bg-black text-white"
                  : "bg-gray-100 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <select className="border rounded-lg px-4 py-2 text-sm">
          <option>Featured</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Top Rated</option>
        </select>

      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {products.map((p) => (
          <div key={p.id} className="group">

            {/* Image */}
            <div className="relative overflow-hidden rounded-xl">

              {p.badge && (
                <span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs px-3 py-1 rounded-full font-medium z-10">
                  {p.badge}
                </span>
              )}

              <img
                src={p.image}
                className="w-full h-85 object-cover group-hover:scale-105 transition duration-300"
              />

              {/* Icons */}
              <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
                <button className="bg-white p-2 rounded-full shadow">
                  <Heart size={16} />
                </button>
                <button className="bg-white p-2 rounded-full shadow">
                  <ShoppingBag size={16} />
                </button>
              </div>

              {/* Quick Add */}
              <div className="absolute bottom-0 left-0 right-0 bg-black text-yellow-400 text-center py-2 text-sm opacity-0 group-hover:opacity-100 transition">
                QUICK ADD
              </div>

            </div>

            {/* Info */}
            <div className="mt-3">

              {/* Stars */}
              <div className="flex items-center text-yellow-400 text-sm mb-1">
                {[...Array(p.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
                <span className="text-gray-500 ml-2 text-xs">
                  ({p.reviews})
                </span>
              </div>

              <h3 className="text-sm font-medium">{p.name}</h3>

              <div className="flex gap-2 items-center mt-1">
                <span className="font-semibold">${p.price}</span>
                {p.oldPrice && (
                  <span className="text-gray-400 line-through text-sm">
                    ${p.oldPrice}
                  </span>
                )}
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}