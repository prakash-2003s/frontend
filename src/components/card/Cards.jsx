
import { Heart, ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";  
const products = [
  {
    id: 1,
    name: "Silk Noir Blazer",
    price: 349,
    oldPrice: 449,
    rating: 4,
    reviews: 124,
    badge: "Best Seller",
    image:
        "/image.png"
  },
  {
    id: 2,
    name: "Cashmere Wrap Coat",
    price: 599,
    rating: 4,
    reviews: 89,
    image:
      "/image1.png",
  },
  {
    id: 3,
    name: "Velvet Evening Dress",
    price: 279,
    oldPrice: 350,
    rating: 4,
    reviews: 203,
    badge: "New",
    image:
      "/image2.png",
  },
  {
    id: 4,
    name: "Gold Chain Handbag",
    price: 189,
    rating: 4,
    reviews: 67,
    image:
      "/image3.png",
  },
];

export default function ProductGrid() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((product) => (
          <div key={product.id} className="group">

            <div className="relative overflow-hidden rounded-xl bg-gray-100 aspect-3/4">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"/>
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition" />

              {product.badge && (
                <span className="absolute top-3 left-3 bg-yellow-400 text-xs px-3 py-1 rounded-full font-semibold">
                  {product.badge}
                </span>
              )}

              <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition">
                <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow hover:bg-yellow-400 hover:text-white">
                  <Heart size={16} />
                </button>

                <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow hover:bg-yellow-400 hover:text-white">
                  <ShoppingBag size={16} />
                </button>
              </div>

              <button className="absolute bottom-0 left-0 right-0 bg-black text-yellow-400 text-sm font-semibold py-3 translate-y-full group-hover:translate-y-0 transition">
                QUICK ADD
              </button>
            </div>

            <div className="mt-3">
              <div className="flex items-center gap-1">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < product.rating
                          ? "text-yellow-400 fill-yellow-400"
                          : "text-gray-300"
                      }
                    />
                  ))}

                <span className="text-xs text-gray-500 ml-1">
                  ({product.reviews})
                </span>
              </div>

              <h3 className="text-sm font-medium mt-1">
                {product.name}
              </h3>

              <div className="flex gap-2 mt-1">
                <span className="font-semibold">${product.price}</span>

                {product.oldPrice && (
                  <span className="text-gray-400 line-through">
                    ${product.oldPrice}
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>

  );
}