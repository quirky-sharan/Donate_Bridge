import { Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import Home from "./pages/Home";
import Donate from "./pages/Donate";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Clothes from "./pages/Clothes";
import Food from "./pages/Food";
import Plastic from "./pages/Plastic";
import Metals from "./pages/Metals";
import Paper from "./pages/Paper";
import Electronics from "./pages/Electronics";
import Misc from "./pages/Misc";
import Profile from "./pages/Profile";
import NGODashboard from "./pages/NGODashboard"; // NGO Dashboard page
import ProtectedRoute from "./components/ProtectedRoute";
import WhyUs from "./components/WhyUs";
import Contact from "./pages/Contact"; // Contact page

export default function App() {
  return (
    <>
      <Header />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/donate" element={<Donate />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/clothes" element={<Clothes />} />
        <Route path="/food" element={<Food />} />
        <Route path="/plastic" element={<Plastic />} />
        <Route path="/metals" element={<Metals />} />
        <Route path="/paper" element={<Paper />} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/misc" element={<Misc />} />
        <Route path="/why-us" element={<WhyUs />} />
        <Route path="/contact" element={<Contact />} />

        {/* Protected Routes */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ngo-dashboard"
          element={
            <ProtectedRoute>
              <NGODashboard />
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}
