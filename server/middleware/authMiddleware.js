import admin from "firebase-admin";

export default async function authMiddleware(req, res, next) {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token" });
    }

    const decoded = await admin.auth().verifyIdToken(token);
    req.user = decoded; // req.user.uid, req.user.email, etc.
    next();
  } catch (error) {
    console.error("🔥 Auth error:", error);
    res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
}
