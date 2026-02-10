import { useState, useMemo } from "react";
import Header from "../components/Header";

export default function Metals() {
  const [ngo, setNgo] = useState(null);
  const [loaded, setLoaded] = useState({});
  const [quantity, setQuantity] = useState(3);
  const [type, setType] = useState("utensils");
  const [packed, setPacked] = useState("yes");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState(0);

  const ngos = [
    {
      name: "Metal Care",
      rating: 4.8,
      desc: "Metal recovery & reuse.",
      image: "https://images.unsplash.com/photo-1601132359864-3b4a4b3c3a18",
    },
    {
      name: "Green Earth",
      rating: 4.6,
      desc: "Scrap recycling network.",
      image: "https://images.unsplash.com/photo-1469571486292-b53601020c0d",
    },
    {
      name: "Reuse Hub",
      rating: 4.7,
      desc: "Extending product lifecycle.",
      image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    },
  ];

  const fallback =
    "https://images.unsplash.com/photo-1509099836639-18ba1795216d";

  const filteredNGOs = useMemo(() => {
    return ngos.filter(
      (n) =>
        n.name.toLowerCase().includes(search.toLowerCase()) &&
        n.rating >= minRating
    );
  }, [search, minRating]);

  const handleSubmit = () => {
    if (!ngo) return alert("Please select NGO");
    alert("Metal pickup requested 🔩");
  };

  return (
    <div className="min-h-screen bg-brand-bg text-white">
      <Header />

      <div className="pt-40 px-6 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-3">Donate Metals</h1>

        <p className="text-white/60 mb-4">
          Select an NGO and provide item details.
        </p>

        <p className="text-green-400 mb-12">
          Please be considerate while donating, it will be really appreciated ❤️
        </p>

        {/* FILTER */}
        <div className="flex flex-col md:flex-row gap-4 mb-10">
          <input
            placeholder="Search NGO..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 p-3 rounded bg-black/30 border border-white/10"
          />
          <select
            value={minRating}
            onChange={(e) => setMinRating(Number(e.target.value))}
            className="p-3 rounded bg-black/30 border border-white/10"
          >
            <option value={0}>All ratings</option>
            <option value={4.5}>4.5+</option>
          </select>
        </div>

        {/* NGO */}
        <h2 className="mb-6 text-green-400 text-lg">Choose NGO</h2>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {filteredNGOs.map((n, i) => (
            <div
              key={i}
              onClick={() => setNgo(n.name)}
              className={`rounded-xl overflow-hidden cursor-pointer border transition duration-300 hover:-translate-y-1 ${
                ngo === n.name
                  ? "border-green-400 shadow-glow"
                  : "border-white/10 hover:border-white/30"
              }`}
            >
              <div className="relative h-44">
                {!loaded[i] && (
                  <div className="absolute inset-0 animate-pulse bg-white/10" />
                )}
                <img
                  src={n.image}
                  onLoad={() => setLoaded((p) => ({ ...p, [i]: true }))}
                  onError={(e) => {
                    e.target.src = fallback;
                    setLoaded((p) => ({ ...p, [i]: true }));
                  }}
                  className={`w-full h-full object-cover ${
                    loaded[i] ? "opacity-100" : "opacity-0"
                  }`}
                />
              </div>

              <div className="p-5">
                <h3 className="font-semibold text-lg">{n.name}</h3>
                <p className="text-white/60 text-sm">{n.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* DETAILS */}
        <h2 className="mb-6 text-green-400 text-lg">Donation Details</h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <label className="text-sm text-white/60">Amount</label>
            <div className="flex items-center gap-4 mt-3">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
              {quantity}
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <div>
            <label className="text-sm text-white/60">Metal type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
            >
              <option value="utensils">Utensils</option>
              <option value="scrap">Scrap</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-white/60">Packed?</label>
            <select
              value={packed}
              onChange={(e) => setPacked(e.target.value)}
              className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
            >
              <option>Yes</option>
              <option>No</option>
            </select>
          </div>

          <div>
            <label className="text-sm text-white/60">Pickup date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
            />
          </div>

          <div className="md:col-span-2">
            <label className="text-sm text-white/60">Extra note</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
            />
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="mt-12 mb-28 w-full bg-green-500 text-black py-4 rounded-lg"
        >
          Request Pickup
        </button>
      </div>
    </div>
  );
}
