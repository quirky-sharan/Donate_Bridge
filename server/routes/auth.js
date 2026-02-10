import express from "express";
import { pool } from "../db.js";
import admin from "firebase-admin";

const router = express.Router();

router.post("/google", async (req, res) => {
  try {
    const { token } = req.body;

    if (!token) return res.status(400).send("No token provided");

    const decoded = await admin.auth().verifyIdToken(token);
    const { uid, name, email, picture } = decoded;

    const existing = await pool.query(
      "SELECT * FROM users WHERE firebase_uid=$1",
      [uid]
    );

    if (existing.rows.length === 0) {
      await pool.query(
        "INSERT INTO users (firebase_uid, name, email, picture) VALUES ($1,$2,$3,$4)",
        [uid, name, email, picture]
      );
    }

    res.json({ message: "Login success" });
  } catch (error) {
    console.error("🔥 /auth/google error:", error);
    res.status(401).send(error.message);
  }
});

export default router;
