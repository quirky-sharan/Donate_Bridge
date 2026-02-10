import fs from "fs";
import express from "express";
import cors from "cors";
import admin from "firebase-admin";

import authRoutes from "./routes/auth.js";
import profileRoutes from "./routes/profile.js";
import donationRoutes from "./routes/donations.js";

// Load service account key manually
const serviceAccount = JSON.parse(
  fs.readFileSync("./serviceAccountKey.json", "utf8")
);

// Initialize Firebase Admin
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => res.send("Backend running 🚀"));

// API routes
app.use("/auth", authRoutes);
app.use("/profile", profileRoutes);
app.use("/donations", donationRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
