const categories = [
  {
    name: "Dresses",
    items: 24,
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c",
  },
  {
    name: "Jackets",
    items: 18,
    image: "https://images.unsplash.com/photo-1520975916090-3105956dac38",
  },
  {
    name: "Accessories",
    items: 32,
    image: "https://images.unsplash.com/photo-1608042314453-ae338d80c427",
  },
  {
    name: "Shoes",
    items: 15,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
  },
  {
    name: "Tops",
    items: 21,
    image: "https://images.unsplash.com/photo-1520975661595-6453be3f7070",
  },
  {
    name: "Bottoms",
    items: 16,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
  },
];

export default function Category() {
  return (
    <section className="bg-gray-100 py-16 mt-10">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <p className="text-yellow-500 tracking-widest text-sm font-semibold uppercase">
            Browse
          </p>

          <h2 className="text-3xl md:text-4xl font-serif font-bold mt-2">
            Shop by Category
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">

          {categories.map((cat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition cursor-pointer group"
            >

              <div className="flex justify-center mb-4">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-12 h-12 object-cover"
                />
              </div>

              <h3 className="font-medium">{cat.name}</h3>

              <p className="text-sm text-gray-500 mt-1">
                {cat.items} items
              </p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}