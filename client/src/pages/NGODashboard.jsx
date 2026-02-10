import { useEffect, useState } from "react";
import Header from "../components/Header";

export default function NGODashboard() {
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(0);

  const [formData, setFormData] = useState({
    ngoName: "",
    ngoType: "",
    certificate: null,
    shortDesc: "",
    longDesc: "",
    otherReq: "",
    acceptedDonations: [], // added field for donation types
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (files) setFormData({ ...formData, [name]: files[0] });
    else setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    alert("NGO registration submitted successfully!"); // placeholder
  };

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    const onMouseMove = (e) => setMouse({ x: e.clientX, y: e.clientY });

    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMouseMove);

    const interval = setInterval(() => setTime((t) => t + 0.02), 16);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      <Header />
      <main className="relative bg-black text-white pt-40 pb-52 overflow-hidden">

        {/* Cursor reactive glow */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background: `radial-gradient(
              600px at ${mouse.x}px ${mouse.y}px,
              rgba(34,197,94,0.15),
              transparent 70%
            )`,
          }}
        />

        {/* Cinematic background glows */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-green-500/20 blur-[200px] rounded-full"
          style={{ top: -200 + scrollY * 0.2 }}
        />
        <div
          className="absolute right-[-300px] w-[700px] h-[700px] bg-green-400/10 blur-[180px] rounded-full"
          style={{ top: 400 + scrollY * 0.25 }}
        />

        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-6 text-center mb-24 z-10">
          <h1
            className="text-5xl md:text-6xl font-bold mb-4"
            style={{ transform: `translateY(${scrollY * 0.15}px)` }}
          >
            NGO <span className="text-green-400">Registration</span>
          </h1>
          <p
            className="text-gray-400 max-w-3xl mx-auto text-lg"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            Register your NGO with DonateBridge to connect with verified donors and showcase your mission transparently.
          </p>
        </section>

        {/* Form */}
        <section className="relative max-w-4xl mx-auto px-6 z-10">
          <form
            className="bg-gray-900/50 backdrop-blur-md rounded-3xl p-12 shadow-2xl grid gap-8"
            onSubmit={handleSubmit}
          >
            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">NGO Name</label>
              <input
                type="text"
                name="ngoName"
                value={formData.ngoName}
                onChange={handleChange}
                placeholder="Your NGO Name"
                className="bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">Type of NGO</label>
              <input
                type="text"
                name="ngoType"
                value={formData.ngoType}
                onChange={handleChange}
                placeholder="e.g., Charity, Shelter, Environmental"
                className="bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">Certificate Upload</label>
              <input
                type="file"
                name="certificate"
                onChange={handleChange}
                className="text-gray-300"
                required
              />
            </div>

            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">Short Description</label>
              <input
                type="text"
                name="shortDesc"
                value={formData.shortDesc}
                onChange={handleChange}
                placeholder="One-line summary of your NGO"
                className="bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">Long Description</label>
              <textarea
                name="longDesc"
                value={formData.longDesc}
                onChange={handleChange}
                rows={5}
                placeholder="Detailed information about your NGO"
                className="bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition resize-none"
              />
            </div>

            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">Other Requirements / Notes</label>
              <textarea
                name="otherReq"
                value={formData.otherReq}
                onChange={handleChange}
                rows={3}
                placeholder="Anything else we should know"
                className="bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition resize-none"
              />
            </div>

            {/* ===== ACCEPTED DONATIONS TAGS ===== */}
            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">Accepted Donations</label>
              <div className="flex flex-wrap gap-3 mt-2">
                {[
                  "Food",
                  "Clothes",
                  "Miscellaneous",
                  "Electronics",
                  "Metals",
                  "Paper",
                  "Books",
                  "Plastic",
                ].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => {
                      setFormData((prev) => {
                        const current = prev.acceptedDonations || [];
                        return {
                          ...prev,
                          acceptedDonations: current.includes(item)
                            ? current.filter((i) => i !== item)
                            : [...current, item],
                        };
                      });
                    }}
                    className={`px-4 py-2 rounded-xl font-medium transition-all duration-200
                      ${
                        formData.acceptedDonations?.includes(item)
                          ? "bg-green-500 text-black shadow-[0_0_30px_rgba(34,197,94,0.6)]"
                          : "bg-gray-800 text-gray-300 hover:bg-green-400/40"
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="bg-green-500 text-black px-14 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-[0_0_60px_rgba(34,197,94,0.6)]"
            >
              Submit Registration
            </button>
          </form>
        </section>
      </main>
    </>
  );
}
