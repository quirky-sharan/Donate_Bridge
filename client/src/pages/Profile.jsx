import { useEffect, useState } from "react";

const MODES = ["Daily", "Monthly", "Yearly"];

export default function Profile() {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState("Daily");
  const [info, setInfo] = useState({
    phone: "",
    address: "",
    city: "",
    country: "",
  });

  // Mock donation stats (later from backend)
  const stats = {
    Daily: { donations: 1, coins: 5 },
    Monthly: { donations: 6, coins: 45 },
    Yearly: { donations: 38, coins: 210 },
  };

  // Generate GitHub-style data: weeks x days
  const weeks = 26; // ~6 months
  const contributions = Array.from({ length: weeks }, () =>
    Array.from({ length: 7 }, () => Math.floor(Math.random() * 5))
  );

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedInfo = localStorage.getItem("profileInfo");

    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedInfo) setInfo(JSON.parse(storedInfo));
  }, []);

  const saveInfo = () => {
    localStorage.setItem("profileInfo", JSON.stringify(info));
    alert("Profile information saved");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center text-white">
        Please login to view your profile.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white pt-28 px-6">
      <div className="max-w-6xl mx-auto space-y-12">

        {/* HEADER */}
        <div className="flex items-center gap-6">
          <img
            src={user.photo}
            className="w-20 h-20 rounded-full border border-green-400"
          />
          <div>
            <h1 className="text-3xl font-semibold">{user.name}</h1>
            <p className="text-gray-400">{user.email}</p>
          </div>
        </div>

        {/* MODE SWITCH */}
        <div className="flex gap-3">
          {MODES.map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-2 rounded-lg text-sm border transition ${
                mode === m
                  ? "bg-green-500 text-black border-green-500"
                  : "border-white/10 text-gray-400 hover:border-green-500"
              }`}
            >
              {m}
            </button>
          ))}
        </div>

        {/* STATS */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <p className="text-gray-400 text-sm">{mode} Donations</p>
            <p className="text-3xl font-bold text-green-400">
              {stats[mode].donations}
            </p>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <p className="text-gray-400 text-sm">E-Coins Earned</p>
            <p className="text-3xl font-bold text-green-400">
              {stats[mode].coins}
            </p>
          </div>
        </div>

        {/* CONTRIBUTION CHART */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-4">
            Donation Activity ({mode})
          </h2>

          <div className="overflow-x-auto">
            <div className="flex gap-2">
              {contributions.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-2">
                  {week.map((level, di) => (
                    <div
                      key={di}
                      title={`${level} donations`}
                      className={`w-4 h-4 rounded-sm transition ${
                        level === 0
                          ? "bg-white/10"
                          : level === 1
                          ? "bg-green-900"
                          : level === 2
                          ? "bg-green-700"
                          : level === 3
                          ? "bg-green-500"
                          : "bg-green-400"
                      }`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          <p className="text-xs text-gray-400 mt-4">
            Brighter blocks mean more donations — donate more to earn more e-coins.
          </p>
        </div>

        {/* INFO SECTION */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <h2 className="text-lg font-semibold mb-6">Your Information</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              ["Phone Number", "phone"],
              ["Address", "address"],
              ["City", "city"],
              ["Country", "country"],
            ].map(([label, key]) => (
              <input
                key={key}
                type="text"
                placeholder={label}
                value={info[key]}
                onChange={(e) =>
                  setInfo({ ...info, [key]: e.target.value })
                }
                className="bg-black border border-white/10 rounded-lg px-4 py-3 text-sm outline-none focus:border-green-500"
              />
            ))}
          </div>

          <button
            onClick={saveInfo}
            className="mt-6 bg-green-500 text-black px-6 py-2 rounded-lg font-medium"
          >
            Save Information
          </button>
        </div>

        {/* MOTIVATION */}
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 text-green-300 text-sm">
          💚 The more consistently you donate, the higher your impact score and
          e-coin rewards. Small actions, big change.
        </div>

      </div>
    </div>
  );
}