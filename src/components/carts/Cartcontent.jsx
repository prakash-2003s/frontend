import { Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
export default function Cartcontent() {
  const cartItems = [
    {
      id: 1,
      name: "Cashmere Wrap Coat",
      category: "Coats",
      price: 599,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1544441893-675973e31985?w=400",
    },
    {
      id: 2,
      name: "Silk Noir Blazer",
      category: "Jackets",
      price: 349,
      qty: 1,
      image:
        "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=400",
    },
  ];

  return (
    <section className="bg-gray-50 min-h-screen p-4 md:p-10">
      <div className="max-w-7xl mx-auto">

        <h1 className="text-3xl font-serif mb-8">Shopping Cart</h1>

        <div className="grid lg:grid-cols-3 gap-8">

          <div className="lg:col-span-2 space-y-6">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row items-center gap-6 bg-white p-4 rounded-xl border"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-28 h-28 object-cover rounded-lg"
                />

                <div className="flex-1 w-full">
                  <h2 className="font-semibold text-lg">{item.name}</h2>
                  <p className="text-gray-500 text-sm">{item.category}</p>

                  <div className="flex items-center justify-between mt-4">

                    {/* Quantity */}
                    <div className="flex items-center border rounded-lg overflow-hidden">
                      <button className="px-3 py-1 text-lg">-</button>
                      <span className="px-4">{item.qty}</span>
                      <button className="px-3 py-1 text-lg">+</button>
                    </div>

                    {/* Price */}
                    <div className="flex items-center gap-4">
                      <span className="font-semibold text-lg">
                        ${item.price}
                      </span>

                      <Trash2 className="w-5 h-5 text-gray-400 cursor-pointer hover:text-red-500" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-gray-100 rounded-xl p-6 h-fit">
            <h2 className="font-semibold text-lg mb-6">Order Summary</h2>

            <div className="space-y-4 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">Subtotal</span>
                <span>$1227</span>
              </div>

              <div className="flex justify-between">
                <span className="text-gray-500">Shipping</span>
                <span>Free</span>
              </div>

              <div className="border-t pt-4 flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span>$1227</span>
              </div>
            </div>

            <button className="mt-6 w-full bg-black text-yellow-400 py-3 rounded-full font-semibold hover:opacity-90 transition">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}