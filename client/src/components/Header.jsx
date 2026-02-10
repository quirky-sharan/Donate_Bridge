import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const [show, setShow] = useState(false);
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    setTimeout(() => setShow(true), 100);

    const stored = localStorage.getItem("user");
    if (stored) setUser(JSON.parse(stored));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
    window.location.reload();
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 pt-6">
      <div className="absolute inset-0 flex justify-center pointer-events-none">
        <div className="w-[500px] h-[120px] bg-green-500/20 blur-[120px] rounded-full" />
      </div>

      <div
        className={`max-w-7xl mx-auto transition-all duration-700 ${
          show ? "translate-y-0 opacity-100" : "-translate-y-10 opacity-0"
        }`}
      >
        <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl px-8 py-4 flex items-center justify-between">
          {/* LOGO */}
          <div
            onClick={() => navigate("/")}
            className="flex items-center gap-3 cursor-pointer"
          >
            <img src="/logo.png" className="w-9 h-9" />
            <span className="text-white font-semibold text-lg">
              DonateBridge
            </span>
          </div>

          {/* NAV LINKS */}
          <div className="hidden md:flex gap-10 text-gray-300 text-sm">
            <span onClick={() => navigate("/")} className="hover:text-green-400 cursor-pointer">Home</span>
            <span onClick={() => navigate("/donate")} className="hover:text-green-400 cursor-pointer">Donate</span>
            <span onClick={() => navigate("/why-us")} className="hover:text-green-400 cursor-pointer">Why us ?</span>
            <span onClick={() => navigate("/contact")} className="hover:text-green-400 cursor-pointer">Contact</span>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-5">
            {/* E-COINS */}
            <div className="flex items-center gap-2 text-gray-300">
              <img src="/coin.png" className="w-5 h-5" />
              <span className="text-sm">{user ? user.coins || 0 : 0} e-coins</span>
            </div>

            {user ? (
              <>
                <span className="text-green-400 text-sm">Hi, {user.name}</span>

                <img
                  src={user.photo || "/default-avatar.png"}
                  onClick={() => navigate("/profile")}
                  className="w-9 h-9 rounded-full cursor-pointer border border-green-400"
                />

                <button
                  onClick={() => navigate("/profile")}
                  className="text-gray-300 text-sm hover:text-green-400"
                >
                  Profile
                </button>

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
