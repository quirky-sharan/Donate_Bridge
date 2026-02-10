import express from "express";
import { pool } from "../db.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// GET user profile
router.get("/", authMiddleware, async (req, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT * FROM users WHERE firebase_uid=$1",
      [req.user.uid]
    );
    res.json(rows[0]);
  } catch (error) {
    console.error("🔥 Profile GET error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// POST or UPDATE user profile
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { phone, address } = req.body;

    if (!address) {
      return res.status(400).json({ message: "Address is required" });
    }

    await pool.query(
      `UPDATE users SET
        phone=$2,
        address_line1=$3,
        address_line2=$4,
        city=$5,
        state=$6,
        pincode=$7,
        country=$8
       WHERE firebase_uid=$1`,
      [
        req.user.uid,
        phone,
        address.line1,
        address.line2,
        address.city,
        address.state,
        address.pincode,
        address.country,
      ]
    );

    res.json({ message: "Profile updated" });
  } catch (error) {
    console.error("🔥 Profile POST error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
