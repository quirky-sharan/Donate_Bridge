import { useState, useMemo } from "react";
import Header from "../components/Header";

export default function Paper() {
  const [ngo, setNgo] = useState(null);
  const [loaded, setLoaded] = useState({});
  const [quantity, setQuantity] = useState(5);
  const [paperType, setPaperType] = useState("mixed");
  const [weightKnown, setWeightKnown] = useState("unknown");
  const [weight, setWeight] = useState("");
  const [packed, setPacked] = useState("yes");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState(0);

  const ngos = [
    {
      name: "Recycle India",
      rating: 4.9,
      desc: "Large scale paper & cardboard recycling.",
      image: "https://images.unsplash.com/photo-1601933470096-0e34634ffcde",
    },
    {
      name: "Green Earth",
      rating: 4.7,
      desc: "Circular economy & waste reduction.",
      image: "https://images.unsplash.com/photo-1469571486292-b53601020c0d",
    },
    {
      name: "Paper Loop",
      rating: 4.6,
      desc: "Reuses paper to create eco products.",
      image: "https://images.unsplash.com/photo-1581579186989-8d4f45d2d2e8",
    },
    {
      name: "EcoLife",
      rating: 4.8,
      desc: "Sustainable waste solutions.",
      image: "https://images.unsplash.com/photo-1497215728101-856f4ea42174",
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
    if (!ngo) {
      alert("Please select an NGO");
      return;
    }

    console.log({
      item: "paper",
      ngo,
      quantity,
      paperType,
      weightKnown,
      weight,
      packed,
      date,
      note,
    });

    alert("Paper pickup requested 📦");
  };

  return (
    <div className="min-h-screen bg-brand-bg text-white">
      <Header />

      <div className="pt-40 px-6 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-3">
          Donate Paper & Cardboard
        </h1>

        <p className="text-white/60 mb-4">
          Newspapers, books, cartons, cardboard boxes and more.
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
            <option value={4.6}>4.6+</option>
            <option value={4.8}>4.8+</option>
          </select>
        </div>

        {/* NGO LIST */}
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
              <div className="relative h-44 overflow-hidden">
                {!loaded[i] && (
                  <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-white/5 via-white/10 to-white/5" />
                )}

                <img
                  src={n.image}
                  onLoad={() =>
                    setLoaded((p) => ({ ...p, [i]: true }))
                  }
                  onError={(e) => {
                    e.target.src = fallback;
                    setLoaded((p) => ({ ...p, [i]: true }));
                  }}
                  className={`w-full h-full object-cover transition duration-700 ${
                    loaded[i] ? "opacity-100 scale-100" : "opacity-0 scale-110"
                  }`}
                />
              </div>

              <div className="p-5">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-lg">{n.name}</h3>
                  <span className="text-sm text-green-400">
                    ⭐ {n.rating}
                  </span>
                </div>

                <p className="text-white/60 text-sm mb-3">{n.desc}</p>

                <button className="text-green-400 text-sm hover:underline">
                  Learn more →
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* DETAILS */}
        <h2 className="mb-6 text-green-400 text-lg">Donation Details</h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Quantity */}
          <div>
            <label className="text-sm text-white/60">
              Number of bundles / boxes
            </label>
            <div className="flex items-center gap-4 mt-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20"
              >
                -
              </button>
              <div className="text-xl w-10 text-center">{quantity}</div>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 rounded-lg bg-white/10 hover:bg-white/20"
              >
                +
              </button>
            </div>
          </div>

          {/* Paper type */}
          <div>
            <label className="text-sm text-white/60">Paper type</label>
            <select
              value={paperType}
              onChange={(e) => setPaperType(e.target.value)}
              className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
            >
              <option value="newspapers">Newspapers</option>
              <option value="books">Books</option>
              <option value="cardboard">Cardboard</option>
              <option value="mixed">Mixed</option>
            </select>
          </div>

          {/* Weight */}
          <div>
            <label className="text-sm text-white/60">Weight</label>
            <select
              value={weightKnown}
              onChange={(e) => setWeightKnown(e.target.value)}
              className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
            >
              <option value="unknown">Unknown</option>
              <option value="known">Known (kg)</option>
            </select>
          </div>

          {weightKnown === "known" && (
            <div>
              <label className="text-sm text-white/60">Approx weight (kg)</label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
              />
            </div>
          )}

          {/* Packed */}
          <div>
            <label className="text-sm text-white/60">Packed?</label>
            <select
              value={packed}
              onChange={(e) => setPacked(e.target.value)}
              className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
            >
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
          </div>

          {/* Date */}
          <div>
            <label className="text-sm text-white/60">Pickup date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
            />
          </div>

          {/* Note */}
          <div className="md:col-span-2">
            <label className="text-sm text-white/60">Extra note</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Anything NGO should know..."
              className="w-full mt-2 p-3 rounded bg-black/30 border border-white/10"
            />
          </div>
        </div>

        {/* SUBMIT */}
        <button
          onClick={handleSubmit}
          className="mt-12 mb-28 w-full bg-green-500 text-black py-4 rounded-lg font-semibold hover:scale-[1.02] transition"
        >
          Request Pickup
        </button>
      </div>
    </div>
  );
}
