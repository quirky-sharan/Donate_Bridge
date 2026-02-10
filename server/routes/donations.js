import express from "express";
import { pool } from "../db.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// CREATE donation
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, quantity } = req.body;

    if (!items) {
      return res.status(400).json({
        error: "items field required",
      });
    }

    const result = await pool.query(
      "INSERT INTO donations (user_id, items, quantity, status) VALUES ($1,$2,$3,$4) RETURNING *",
      [req.user.uid, items, quantity || 1, "pending"]
    );

    return res.json({
      success: true,
      donation: result.rows[0],
    });

  } catch (error) {
    console.error("🔥 Donation error:", error);

    // ✅ ALWAYS JSON
    return res.status(500).json({
      error: error.message,
      stack: error.stack,
    });
  }
});

// GET user donations
router.get("/my-donations", authMiddleware, async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM donations WHERE user_id=$1 ORDER BY id DESC",
      [req.user.uid]
    );

    return res.json(result.rows);

  } catch (error) {
    return res.status(500).json({
      error: error.message,
    });
  }
});

export default router;