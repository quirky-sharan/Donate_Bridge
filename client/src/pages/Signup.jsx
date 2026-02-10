import { useState } from "react";
import Header from "../components/Header";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { useNavigate } from "react-router-dom";

// ✅ Auto switch between local & railway
const API_BASE =
  import.meta.env.VITE_BACKEND_URL ||
  "http://localhost:5000";

export default function Signup() {
  const [role, setRole] = useState(null);
  const navigate = useNavigate();

  const handleGoogleSignup = async () => {
    if (!role) return alert("Please select your role first");

    try {
      // 1️⃣ Firebase Google login
      const result = await signInWithPopup(auth, provider);
      const firebaseToken = await result.user.getIdToken();

      // 2️⃣ Send to YOUR backend (Railway / Local)
      const response = await fetch(`${API_BASE}/auth/google`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          token: firebaseToken,
          email: result.user.email,
          name: result.user.displayName,
          photo: result.user.photoURL,
          role: role,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Backend auth failed");
      }

      // 3️⃣ Store BACKEND session (not firebase)
      localStorage.setItem("token", data.token);

      localStorage.setItem(
        "user",
        JSON.stringify({
          name: result.user.displayName,
          email: result.user.email,
          photo: result.user.photoURL,
          role: role,
        })
      );

      // 4️⃣ Navigate based on role
      if (role === "ngo") navigate("/ngo-dashboard");
      else navigate("/");

      window.location.reload();

    } catch (err) {
      console.log("Signup Error:", err);
      alert(err.message || "Signup failed");
    }
  };

  if (!role) {
    return (
      <div className="min-h-screen bg-brand-bg text-white flex items-center justify-center px-6">
        <div className="w-full max-w-md text-center">
          <h1 className="text-3xl font-semibold mb-8">Sign up as</h1>
          <div className="flex flex-col gap-6">
            <button
              onClick={() => setRole("user")}
              className="py-4 rounded-xl bg-green-500 hover:bg-green-600 transition"
            >
              🙋 User
            </button>
            <button
              onClick={() => setRole("ngo")}
              className="py-4 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
            >
              🏢 NGO
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-bg text-white">
      <Header />

      <section className="pt-40 px-6 pb-20 relative flex justify-center">
        <div className="absolute inset-0 flex justify-center pointer-events-none">
          <div className="w-[700px] h-[300px] bg-green-500/10 blur-[140px] rounded-full" />
        </div>

        <div className="relative w-full max-w-md backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-8">
          <h1 className="text-3xl font-semibold mb-2">
            Sign up as {role === "user" ? "User" : "NGO"}
          </h1>

          <div className="my-8 flex items-center gap-4 text-white/30 text-sm">
            <div className="flex-1 h-px bg-white/10" />
            Continue with
            <div className="flex-1 h-px bg-white/10" />
          </div>

          <button
            onClick={handleGoogleSignup}
            className="w-full flex items-center justify-center gap-3 py-3 rounded-lg border border-white/10 bg-white/5"
          >
            <img
              src="https://www.svgrepo.com/show/475656/google-color.svg"
              className="w-5 h-5"
            />
            <span className="text-white/80">Sign up with Google</span>
          </button>
        </div>
      </section>
    </div>
  );
}