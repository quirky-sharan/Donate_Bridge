import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [user, setUser] = useState(null);
  const [coins, setCoins] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) {
      const u = JSON.parse(stored);
      setUser(u);

      if (u.coins) setCoins(u.coins);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
    window.location.reload();
  };

  const goHome = () => {
    if (user?.role === "ngo") {
      navigate("/ngo-dashboard");
    } else {
      navigate("/");
    }
  };

  const goProfile = () => {
    if (user?.role === "ngo") {
      navigate("/ngo/profile");
    } else {
      navigate("/profile");
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 pt-6">
      <div className="max-w-7xl mx-auto">
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-8 py-4 flex items-center justify-between">

          {/* LOGO */}
          <div onClick={goHome} className="flex items-center gap-3 cursor-pointer">
            <img src="/logo.png" className="w-9 h-9" />
            <span className="text-white font-semibold text-lg">
              DonateBridge
            </span>
          </div>

          {/* NAVIGATION */}
          <div className="hidden md:flex gap-10 text-gray-300 text-sm">
            <span onClick={goHome} className="hover:text-green-400 cursor-pointer">
              Home
            </span>

            <span
              onClick={() => navigate("/why-us")}
              className="hover:text-green-400 cursor-pointer"
            >
              Why us ?
            </span>

            {/* ✅ ADDED ONLY THIS BUTTON – NOTHING ELSE TOUCHED */}
            <span
              onClick={() => navigate("/noble-cause")}
              className="hover:text-green-400 cursor-pointer"
            >
              Noble Cause
            </span>

            <span
              onClick={() => navigate("/contact")}
              className="hover:text-green-400 cursor-pointer"
            >
              Contact
            </span>

            {user && (
              <span
                onClick={() => navigate("/donate")}
                className="hover:text-green-400 cursor-pointer"
              >
                Donate
              </span>
            )}
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-5">
            {user ? (
              <>
                <div className="flex items-center gap-2 text-green-400">
                  <img
                    src="/coin.png"
                    className="w-5 h-5"
                    alt="e-coin"
                  />
                  <span className="text-sm">
                    {coins} e-coins
                  </span>
                </div>

                <span className="text-green-400 text-sm">
                  Hi, {user.name}
                </span>

                <img
                  src={user.photo || "/default-avatar.png"}
                  onClick={goProfile}
                  className="w-9 h-9 rounded-full cursor-pointer border border-green-400"
                />

                <button
                  onClick={handleLogout}
                  className="text-red-400 text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => navigate("/login")}
                  className="text-gray-300"
                >
                  Login
                </button>

                <button
                  onClick={() => navigate("/signup")}
                  className="bg-green-500 text-black px-4 py-2 rounded-lg"
                >
                  Sign up
                </button>
              </>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}