import React from "react";
import { Link } from "react-router-dom";
const testimonials = [
  {
    rating: 5,
    text: "LUXORA has redefined my wardrobe. The quality is impeccable and the designs are timeless.",
    name: "Sophia Laurent",
    role: "Fashion Editor",
    initials: "SL",
  },
  {
    rating: 5,
    text: "Every piece feels like a luxury investment. The attention to detail is extraordinary.",
    name: "James Chen",
    role: "Style Consultant",
    initials: "JC",
  },
  {
    rating: 5,
    text: "Finally, a brand that understands modern elegance. I'm a customer for life.",
    name: "Isabella Romano",
    role: "Creative Director",
    initials: "IR",
  },
];

const Stars = ({ count }) => {
  return (
    <div className="flex gap-1 mb-4">
      {Array.from({ length: count }).map((_, i) => (
        <span key={i} className="text-yellow-400 text-3xl">*</span>
      ))}
    </div>
  );
};

export default function TestimonialsSection() {
  return (
    <section className="bg-black text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-yellow-400 tracking-[0.3em] text-sm mb-4">TESTIMONIALS</p>
          <h2 className="text-3xl md:text-5xl font-semibold text-yellow-400">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((t, index) => (
            <div key={index} className="flex flex-col">
              <Stars count={t.rating} />

              <p className="text-gray-300 leading-relaxed mb-6">
                {t.text}
              </p>

              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-400 font-semibold">
                  {t.initials}
                </div>

                <div>
                  <p className="text-yellow-400 font-semibold">{t.name}</p>
                  <p className="text-sm text-gray-400">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
