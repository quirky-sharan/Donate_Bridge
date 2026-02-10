import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Header from "../components/Header";

export default function WhyUs() {
  const navigate = useNavigate();
  const [scrollY, setScrollY] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);

    const onScroll = () => setScrollY(window.scrollY);
    const onMouseMove = (e) =>
      setMouse({ x: e.clientX, y: e.clientY });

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

  /* STAR MOTION (smooth sine wave) */
  const starX = 70 + Math.sin(time) * 25; // right ↔ left
  const starY = 160 + scrollY * 0.2 + Math.cos(time * 1.5) * 20;

  return (
    <>
      <Header />

      <main className="relative bg-black text-white pt-40 pb-52 overflow-hidden">

        {/* ===== CURSOR REACTIVE GLOW ===== */}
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

        {/* ===== CINEMATIC BACKGROUND GLOWS ===== */}
        <div
          className="absolute left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-green-500/20 blur-[200px] rounded-full"
          style={{ top: -200 + scrollY * 0.2 }}
        />

        <div
          className="absolute right-[-300px] w-[700px] h-[700px] bg-green-400/10 blur-[180px] rounded-full"
          style={{ top: 400 + scrollY * 0.25 }}
        />

        {/* ===== FLOATING TWINKLING STAR ===== */}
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

        {/* ===== HERO ===== */}
        <section className="relative max-w-7xl mx-auto px-6 text-center mb-44 z-10">
          <h1
            className="text-5xl md:text-6xl font-bold mb-8"
            style={{ transform: `translateY(${scrollY * 0.15}px)` }}
          >
            Built to <span className="text-green-400">Connect Kindness</span>
          </h1>
          <p
            className="text-gray-400 max-w-3xl mx-auto text-lg"
            style={{ transform: `translateY(${scrollY * 0.1}px)` }}
          >
            DonateBridge connects households and NGOs through a transparent,
            eco-conscious donation ecosystem designed for real-world impact.
          </p>
        </section>

        {/* ===== DONORS ===== */}
        <section className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center mb-48 z-10">
          <div style={{ transform: `translateY(${scrollY * 0.12}px)` }}>
            <h2 className="text-3xl font-semibold text-green-400 mb-6">
              For Donors
            </h2>
            <p className="text-gray-300 mb-6">
              Donate with confidence. Track real impact. Reduce waste responsibly
              while making kindness measurable.
            </p>
            <ul className="space-y-3 text-gray-300">
              <li>• Verified NGOs only</li>
              <li>• Zero middlemen</li>
              <li>• Transparent donation lifecycle</li>
              <li>• Eco-reward incentives</li>
            </ul>
          </div>

          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=900&q=80"
            className="rounded-3xl shadow-2xl hover:scale-[1.03] transition duration-700"
            alt="Donating clothes"
          />
        </section>

        {/* ===== NGOs ===== */}
        <section className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center mb-52 z-10">
          <img
            src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=900&q=80"
            className="rounded-3xl shadow-2xl hover:scale-[1.03] transition duration-700"
            alt="NGO volunteers"
          />

          <div style={{ transform: `translateY(${scrollY * 0.14}px)` }}>
            <h2 className="text-3xl font-semibold text-green-400 mb-6">
              For NGOs
            </h2>
            <p className="text-gray-300 mb-6">
              Reach donors faster, reduce logistics friction, and build public
              trust through transparent impact tracking.
            </p>
            <ul className="space-y-3 text-gray-300">
              <li>• Local donor discovery</li>
              <li>• Reduced operational cost</li>
              <li>• Verified credibility system</li>
              <li>• Stronger long-term trust</li>
            </ul>
          </div>
        </section>

        {/* ===== CTA ===== */}
        <section className="relative text-center z-10">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Make an Impact?
          </h2>
          <p className="text-gray-400 mb-12">
            Every small action creates lasting change.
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
