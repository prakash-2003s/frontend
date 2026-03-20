import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Truck, Shield, RefreshCw } from "lucide-react";

export default function Hero() {
  const features = [
    { icon: Truck, text: "Free Shipping Over $200" },
    { icon: Shield, text: "Secure Payment" },
    { icon: RefreshCw, text: "30-Day Returns" },
  ];

  return (
    <>
      <section className="relative min-h-[90vh] md:min-h-screen flex items-center bg-primary overflow-hidden">
        <div className="absolute inset-0">
          <img
          src="/photo.jpg" 
            alt="Luxury fashion"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-linear-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="container mx-auto px-10 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="text-yellow-400 text-xs sm:text-sm font-semibold tracking-[0.3em] uppercase mb-4 block">
              New Collection 2026
            </span>

            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Redefine Your <span className="text-yellow-400">Elegance</span>
            </h1>

            <p className="text-white/80 text-base sm:text-lg md:text-xl mb-8 max-w-lg">
              Discover timeless pieces crafted with precision. Where luxury
              meets modern sophistication.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 bg-yellow-400 text-black px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:opacity-90 transition"
              >
                Shop Now <ArrowRight size={18} />
              </Link>

              <Link
                to="/shop"
                className="inline-flex items-center gap-2 border border-white/30 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-white/10 transition"
              >
                Explore Collection
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-gray-200 bg-white">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-0 md:divide-x divide-gray-200">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="flex items-center justify-center gap-3 py-2"
                >
                  <Icon className="w-5 h-5 text-yellow-500" />
                  <span className="text-sm font-medium text-gray-700">
                    {feature.text}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}