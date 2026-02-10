import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function Donate() {
  const [visible, setVisible] = useState(false);
  const [loadedImages, setLoadedImages] = useState({});
  const [history, setHistory] = useState([]);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    setTimeout(() => setVisible(true), 100);

    // ✅ FIXED → PORT 5000
    if (token) {
      fetch("http://localhost:5000/donations/my-donations", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then(async (res) => {
          const text = await res.text();
          try {
            return JSON.parse(text);
          } catch {
            return [];
          }
        })
        .then(setHistory)
        .catch(() => setHistory([]));
    }
  }, []);

  // ✅ FIXED → PORT 5000
  const quickDonate = async (category) => {
    if (!token) {
      navigate("/login");
      return;
    }

    try {
      await fetch("http://localhost:5000/donations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          items: category,
          quantity: 1,
        }),
      });

      const res = await fetch(
        "http://localhost:5000/donations/my-donations",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const text = await res.text();
      try {
        setHistory(JSON.parse(text));
      } catch {
        setHistory([]);
      }

      navigate(`/${category.toLowerCase()}`);
    } catch (e) {
      alert("Cannot connect to backend on port 5000");
    }
  };

  const categories = [
    { title: "Clothes", icon: "👕", desc: "Wearables, blankets, footwear.", image: "https://images.pexels.com/photos/934070/pexels-photo-934070.jpeg" },
    { title: "Food", icon: "🍱", desc: "Cooked or packaged meals.", image: "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg" },
    { title: "Plastic", icon: "♻️", desc: "Reusable or recyclable plastic.", image: "https://images.pexels.com/photos/802221/pexels-photo-802221.jpeg" },
    { title: "Metals", icon: "🔩", desc: "Utensils, scrap, containers.", image: "https://images.pexels.com/photos/209235/pexels-photo-209235.jpeg" },
    { title: "Paper", icon: "📄", desc: "Books, newspapers, cartons.", image: "https://images.pexels.com/photos/590493/pexels-photo-590493.jpeg" },
    { title: "Electronics", icon: "💻", desc: "Phones, laptops, appliances.", image: "https://images.pexels.com/photos/356056/pexels-photo-356056.jpeg" },
    { title: "Miscellaneous", icon: "📦", desc: "Other usable household items.", image: "https://images.pexels.com/photos/4246112/pexels-photo-4246112.jpeg" },
  ];

  return (
    <div className="min-h-screen bg-brand-bg text-white">
      <Header />

      <section className="pt-40 px-6 pb-28">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold">
            Choose what you want to donate
          </h1>

          <p className="text-white/60 mt-4 mb-16">
            Select a category and we’ll connect you with the right NGO.
          </p>

          {history.length > 0 && (
            <div className="mb-10 text-left bg-white/5 p-4 rounded-xl">
              <h2 className="text-lg mb-2">Your Recent Donations</h2>

              {history.map((d, i) => (
                <div key={i} className="text-sm text-white/70">
                  {d.items} — {d.status}
                </div>
              ))}
            </div>
          )}

          <div className="grid md:grid-cols-3 gap-10">
            {categories.map((item, i) => (
              <div
                key={i}
                onClick={() => quickDonate(item.title)}
                className="rounded-2xl p-10 cursor-pointer bg-white/[0.04]"
              >
                <div className="text-4xl mb-5">{item.icon}</div>

                <h3 className="text-xl font-semibold mb-2">
                  {item.title}
                </h3>

                <p className="text-white/60 text-sm">
                  {item.desc}
                </p>

                <div className="mt-6 text-green-400 text-sm">
                  Continue →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}