import { auth, provider } from "./firebase";
import { signInWithPopup } from "firebase/auth";
import { API_BASE } from "./config";

export const googleLogin = async () => {
  try {
    // 1. Firebase Google popup
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    // 2. Get Firebase token
    const idToken = await user.getIdToken();

    // 3. Send to YOUR backend (Railway or Local)
    const res = await fetch(`${API_BASE}/auth/google`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        token: idToken,
        email: user.email,
        name: user.displayName,
        photo: user.photoURL,
      }),
    });

    const data = await res.json();

    // 4. Store backend JWT
    localStorage.setItem("token", data.token);

    return data;
  } catch (err) {
    console.error("Google login error:", err);
    throw err;
  }
};