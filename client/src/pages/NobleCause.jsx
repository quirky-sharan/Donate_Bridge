import { useState } from "react";
import Header from "../components/Header";

export default function NobleCause() {
  const [mode, setMode] = useState("buy");
  const [category, setCategory] = useState("all");
  const [maxPrice, setMaxPrice] = useState(500);

  const items = [
    { id: 1, title: "Winter Clothes Bundle", price: 99, cat: "clothes", img: "https://images.pexels.com/photos/6348047/pexels-photo-6348047.jpeg" },
    { id: 2, title: "Basic Android Phone", price: 199, cat: "gadgets", img: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg" },
    { id: 3, title: "School Bag", price: 59, cat: "misc", img: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg" },
    { id: 4, title: "Old Laptop (Working)", price: 499, cat: "gadgets", img: "https://images.pexels.com/photos/18105/pexels-photo.jpg" },
    { id: 5, title: "Children Clothes", price: 49, cat: "clothes", img: "https://images.pexels.com/photos/325876/pexels-photo-325876.jpeg" },
    { id: 6, title: "Kitchen Utensils", price: 79, cat: "misc", img: "https://images.pexels.com/photos/4226806/pexels-photo-4226806.jpeg" },

    // ---- added more to reach ~24 ----
    { id: 7, title: "Power Bank", price: 120, cat: "gadgets", img: "https://images.pexels.com/photos/5207199/pexels-photo-5207199.jpeg" },
    { id: 8, title: "Books Bundle", price: 70, cat: "misc", img: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg" },
    { id: 9, title: "Shoes Pair", price: 90, cat: "clothes", img: "https://images.pexels.com/photos/19090/pexels-photo.jpg" },
    { id: 10, title: "Tablet Old", price: 250, cat: "gadgets", img: "https://images.pexels.com/photos/374074/pexels-photo-374074.jpeg" },
    { id: 11, title: "Toys Pack", price: 60, cat: "misc", img: "https://images.pexels.com/photos/3661194/pexels-photo-3661194.jpeg" },
    { id: 12, title: "Jeans & Tshirts", price: 110, cat: "clothes", img: "https://images.pexels.com/photos/4046306/pexels-photo-4046306.jpeg" },

    { id: 13, title: "Bluetooth Speaker", price: 180, cat: "gadgets", img: "https://images.pexels.com/photos/63703/pexels-photo-63703.jpeg" },
    { id: 14, title: "Study Table", price: 220, cat: "misc", img: "https://images.pexels.com/photos/276651/pexels-photo-276651.jpeg" },
    { id: 15, title: "Blankets", price: 130, cat: "clothes", img: "https://images.pexels.com/photos/4210850/pexels-photo-4210850.jpeg" },
    { id: 16, title: "Keyboard Mouse", price: 100, cat: "gadgets", img: "https://images.pexels.com/photos/2115257/pexels-photo-2115257.jpeg" },
    { id: 17, title: "Curtains", price: 85, cat: "misc", img: "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg" },
    { id: 18, title: "Jackets", price: 140, cat: "clothes", img: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg" },

    { id: 19, title: "Headphones", price: 150, cat: "gadgets", img: "https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg" },
    { id: 20, title: "Cycle Old", price: 300, cat: "misc", img: "https://images.pexels.com/photos/276517/pexels-photo-276517.jpeg" },
    { id: 21, title: "Sweaters", price: 95, cat: "clothes", img: "https://images.pexels.com/photos/631165/pexels-photo-631165.jpeg" },
    { id: 22, title: "Monitor", price: 350, cat: "gadgets", img: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg" },
    { id: 23, title: "Mattress", price: 200, cat: "misc", img: "https://images.pexels.com/photos/276534/pexels-photo-276534.jpeg" },
    { id: 24, title: "Rain Coats", price: 80, cat: "clothes", img: "https://images.pexels.com/photos/45982/pexels-photo-45982.jpeg" },
  ];

  const filtered = items.filter(
    i =>
      (category === "all" || i.cat === category) &&
      i.price <= maxPrice
  );

  return (
    <div className="min-h-screen bg-brand-bg text-white">
      <Header />

      <section className="pt-36 px-6 pb-24 max-w-6xl mx-auto">
        <h1 className="text-4xl font-semibold text-center mb-2">
          🌱 Noble Cause Market
        </h1>

        <p className="text-white/70 text-center mb-10">
          Buy & sell at very cheap prices — reuse culture, help someone in need.
        </p>

        {/* TOGGLE */}
        <div className="flex justify-center mb-8">
          <div className="bg-white/5 border border-white/10 rounded-xl p-1 flex gap-2">
            <button
              onClick={() => setMode("buy")}
              className={`px-6 py-2 rounded-lg transition ${
                mode === "buy" ? "bg-green-500 text-black" : "text-white/70"
              }`}
            >
              Buy Items
            </button>

            <button
              onClick={() => setMode("sell")}
              className={`px-6 py-2 rounded-lg transition ${
                mode === "sell" ? "bg-green-500 text-black" : "text-white/70"
              }`}
            >
              Sell Items
            </button>
          </div>
        </div>

        {/* =============== BUY SECTION =============== */}
        {mode === "buy" && (
          <>
            {/* FILTERS */}
            <div className="mb-8 grid md:grid-cols-3 gap-4">
              <select
                onChange={e => setCategory(e.target.value)}
                className="bg-black/30 border border-white/10 rounded-lg p-3"
              >
                <option value="all">All Categories</option>
                <option value="clothes">Clothes</option>
                <option value="gadgets">Gadgets</option>
                <option value="misc">Misc</option>
              </select>

              <div className="flex items-center gap-3">
                <span className="text-sm">Max Price:</span>
                <input
                  type="range"
                  min="50"
                  max="500"
                  value={maxPrice}
                  onChange={e => setMaxPrice(e.target.value)}
                  className="flex-1"
                />
                <span className="text-green-400">₹{maxPrice}</span>
              </div>
            </div>

            {/* GRID */}
            <div className="grid md:grid-cols-3 gap-6">
              {filtered.map(item => (
                <div
                  key={item.id}
                  className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl overflow-hidden"
                >
                  <img
                    src={item.img}
                    className="w-full h-44 object-cover"
                  />

                  <div className="p-5 space-y-3">
                    <h3 className="text-lg">{item.title}</h3>

                    <div className="flex justify-between items-center">
                      <span className="text-green-400">₹{item.price}</span>

                      <button className="bg-green-500 text-black px-4 py-2 rounded-lg text-sm">
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* =============== SELL SECTION =============== */}
        {mode === "sell" && (
          <div className="max-w-xl mx-auto backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-7 space-y-4">

            <h2 className="text-xl mb-2">List Item for Noble Cause</h2>

            <input
              placeholder="Item title"
              className="w-full bg-black/30 border border-white/10 rounded-lg p-3 outline-none"
            />

            <textarea
              placeholder="Description"
              className="w-full bg-black/30 border border-white/10 rounded-lg p-3 outline-none h-24"
            />

            <input
              placeholder="Very cheap price (₹)"
              className="w-full bg-black/30 border border-white/10 rounded-lg p-3 outline-none"
            />

            {/* PHOTO UPLOAD */}
            <div className="border border-dashed border-white/20 rounded-lg p-4 text-center text-sm text-white/70">
              <input type="file" className="mb-2" />
              <p>Add clear photo of item</p>
            </div>

            <button className="w-full bg-green-500 text-black py-3 rounded-lg mt-2">
              List for Noble Cause
            </button>

            <p className="text-xs text-white/50 text-center">
              Keep prices minimal. This space is for helping, not profit 💚
            </p>
          </div>
        )}
      </section>
    </div>
  );
}