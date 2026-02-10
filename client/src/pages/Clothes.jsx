import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function Clothes() {
  const navigate = useNavigate();

  const [ngo, setNgo] = useState(null);
  const [loaded, setLoaded] = useState({});
  const [quantity, setQuantity] = useState(3);
  const [condition, setCondition] = useState("good");
  const [gender, setGender] = useState("mixed");
  const [packed, setPacked] = useState("yes");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");

  const [search, setSearch] = useState("");
  const [minRating, setMinRating] = useState(0);

  const ngos = [
    {
      name: "Helping Hands",
      rating: 4.8,
      desc: "Supports families with essential clothing and winter kits across the city with dignity focused distribution.",
      image: "https://images.unsplash.com/photo-1559027615-cd4628902d4a",
    },
    {
      name: "Green Earth",
      rating: 4.6,
      desc: "Promotes reuse to reduce landfill waste and provides garments to migrant workers.",
      image: "https://images.unsplash.com/photo-1469571486292-b53601020c0d",
    },
    {
      name: "Care Foundation",
      rating: 4.7,
      desc: "Provides clothing for children in need and supports shelter homes.",
      image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c",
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

  const handleSubmit = async () => {
    if (!ngo) return alert("Please select NGO");

    const token = localStorage.getItem("token");
    if (!token) return navigate("/login");

    try {
      await fetch("http://localhost:5000/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: "clothes",
          quantity,
          meta: { ngo, condition, gender, packed, date, note },
        }),
      });

      alert("Pickup request sent 🚀");
      navigate("/profile");
    } catch {
      alert("Backend connection failed");
    }
  };

  return (
    <div className="min-h-screen bg-brand-bg text-white">
      <Header />

      <div className="pt-40 px-6 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-3">Donate Clothes</h1>

        <p className="text-white/60 mb-4">
          Select an NGO and provide item details.
        </p>

        <p className="text-green-400 mb-12">
          Please be considerate while donating ❤️
        </p>

        {/* FILTER BAR */}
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
            <option value={4.7}>4.7+</option>
          </select>
        </div>

        {/* NGO CARDS WITH IMAGES */}
        <h2 className="mb-6 text-green-400 text-lg">Choose NGO</h2>

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {filteredNGOs.map((n, i) => (
            <div
              key={i}
              onClick={() => setNgo(n.name)}
              className={`rounded-xl overflow-hidden cursor-pointer border transition ${
                ngo === n.name
                  ? "border-green-400 shadow-lg"
                  : "border-white/10"
              }`}
            >
              <div className="relative h-44">
                {!loaded[i] && (
                  <div className="absolute inset-0 animate-pulse bg-white/10" />
                )}

                <img
                  src={n.image}
                  onLoad={() => setLoaded((p) => ({ ...p, [i]: true }))}
                  onError={(e) => (e.target.src = fallback)}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5">
                <div className="flex justify-between mb-2">
                  <h3 className="font-semibold">{n.name}</h3>
                  <span className="text-green-400">⭐ {n.rating}</span>
                </div>

                <p className="text-white/60 text-sm mb-3">{n.desc}</p>

                <div className="text-green-400 text-sm">
                  {ngo === n.name ? "Selected ✓" : "Select NGO →"}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DETAILS SECTION – FIXED LAYOUT */}
        <h2 className="mb-6 text-green-400 text-lg">
          Donation Details
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Quantity */}
          <div>
            <label className="text-white/60">Number of clothes</label>
            <div className="flex items-center gap-4 mt-3">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-10 bg-white/10 rounded"
              >
                -
              </button>

              <div className="text-xl">{quantity}</div>

              <button
                onClick={() => setQuantity(quantity + 1)}
                className="w-10 h-10 bg-white/10 rounded"
              >
                +
              </button>
            </div>
          </div>

          {/* Condition */}
          <select
            className="p-3 bg-black/30 border border-white/10 rounded"
            value={condition}
            onChange={(e) => setCondition(e.target.value)}
          >
            <option value="good">Good</option>
            <option value="usable">Usable</option>
            <option value="damaged">Damaged</option>
          </select>

          {/* Gender */}
          <select
            className="p-3 bg-black/30 border border-white/10 rounded"
            value={gender}
            onChange={(e) => setGender(e.target.value)}
          >
            <option value="men">Men</option>
            <option value="women">Women</option>
            <option value="kids">Kids</option>
            <option value="mixed">Mixed</option>
          </select>

          {/* Date */}
          <input
            type="date"
            className="p-3 bg-black/30 border border-white/10 rounded"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />

          {/* Note */}
          <textarea
            className="md:col-span-2 p-3 bg-black/30 border border-white/10 rounded"
            placeholder="Note for NGO"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <button
          onClick={handleSubmit}
          className="mt-12 w-full bg-green-500 text-black py-4 rounded-lg"
        >
          Request Pickup
        </button>
      </div>
    </div>
  );
}