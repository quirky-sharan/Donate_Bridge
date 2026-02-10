import { useState, useEffect } from "react";

export default function NGOProfile() {
  const [ngo, setNgo] = useState(null);
  const token = localStorage.getItem("token");

  useEffect(() => {
    // ✅ FIXED PORT
    fetch("http://localhost:5000/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(async (res) => {
        const text = await res.text();
        try {
          return JSON.parse(text);
        } catch {
          return null;
        }
      })
      .then(setNgo);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setNgo((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    await fetch("http://localhost:5000/profile", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        phone: ngo.phone,
        address: {
          line1: ngo.address_line1,
          city: ngo.city,
        },
      }),
    });

    alert("Saved!");
  };

  if (!ngo) return <div className="text-white">Loading...</div>;

  return (
    <div className="min-h-screen bg-black text-white pt-28 px-6">
      <h1 className="text-3xl font-bold mb-6">NGO Profile</h1>

      <input
        className="bg-white/10 p-2 rounded"
        name="phone"
        value={ngo.phone || ""}
        onChange={handleChange}
      />

      <button
        className="mt-4 bg-green-500 text-black px-6 py-2 rounded"
        onClick={handleSave}
      >
        Save
      </button>
    </div>
  );
}