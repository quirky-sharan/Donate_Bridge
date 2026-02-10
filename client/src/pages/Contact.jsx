import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";

export default function Contact() {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    const onScroll = () => setScrollY(window.scrollY);
    const onMouseMove = (e) => setMouse({ x: e.clientX, y: e.clientY });

    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMouseMove);

    const interval = setInterval(() => {
      setTime((t) => t + 0.02);
    }, 16);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
      clearInterval(interval);
    };
  }, []);

  /* Floating star motion */
  const starX = 60 + Math.sin(time) * 30;
  const starY = 180 + scrollY * 0.2 + Math.cos(time * 1.5) * 20;

  return (
    <>
      <Header />

      <main className="relative bg-black text-white pt-40 pb-52 overflow-hidden">

        {/* Cursor reactive glow */}
        <div
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            background: `radial-gradient(
              600px at ${mouse.x}px ${mouse.y}px,
              rgba(34,197,94,0.15),
              transparent 70%
            )`,
          }}
        />

        {/* Cinematic background glows */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-green-500/20 blur-[200px] rounded-full"
          style={{ top: -200 + scrollY * 0.2 }}
        />
        <div
          className="absolute right-[-300px] w-[700px] h-[700px] bg-green-400/10 blur-[180px] rounded-full"
          style={{ top: 400 + scrollY * 0.25 }}
        />

        {/* Floating twinkling star */}
        <div
          className="fixed z-40 text-2xl select-none pointer-events-none transition-transform duration-300"
          style={{
            top: starY,
            left: `${starX}%`,
            filter: "drop-shadow(0 0 14px rgba(255,255,255,0.9))",
            transform: `scale(${1 + Math.sin(time * 3) * 0.1})`,
            opacity: 0.85 + Math.sin(time * 4) * 0.15,
          }}
        >
          ✨
        </div>

        {/* Hero */}
        <section className="relative max-w-7xl mx-auto px-6 text-center mb-44 z-10">
          <h1
            className="text-5xl md:text-6xl font-bold mb-8"
            style={{ transform: `translateY(${scrollY * 0.15}px)` }}
          >
            Get in <span className="text-green-400">Touch with Us</span>
          </h1>
          <p
            className="text-gray-400 max-w-3xl mx-auto text-lg"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            We’d love to hear from you. Whether it’s a question, feedback, or collaboration, reach out and we’ll get back to you swiftly.
          </p>
        </section>

        {/* Contact Form */}
        <section className="relative max-w-3xl mx-auto px-6 z-10">
          <form className="bg-gray-900/50 backdrop-blur-md rounded-3xl p-12 shadow-2xl grid gap-8">
            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">Name</label>
              <input
                type="text"
                placeholder="Your Name"
                className="bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
              />
            </div>
            <div className="grid gap-2">
              <label className="text-gray-300 font-medium">Message</label>
              <textarea
                placeholder="Write your message..."
                rows={5}
                className="bg-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400 transition resize-none"
              />
            </div>
            <button
              type="submit"
              className="bg-green-500 text-black px-12 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-[0_0_60px_rgba(34,197,94,0.6)]"
            >
              Send Message
            </button>
          </form>
        </section>

        {/* CTA */}
        <section className="relative text-center mt-24 z-10">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Make an Impact?
          </h2>
          <p className="text-gray-400 mb-12">
            Join us in connecting kindness across communities.
          </p>
          <button
            onClick={() => navigate("/donate")}
            className="bg-green-500 text-black px-14 py-4 rounded-xl font-semibold
                       hover:scale-105 transition-all duration-300
                       shadow-[0_0_60px_rgba(34,197,94,0.6)]"
          >
            Start Donating
          </button>
        </section>
      </main>
    </>
  );
}
