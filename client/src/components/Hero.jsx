import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const [sparks, setSparks] = useState([]);
  const navigate = useNavigate();
  const coreRef = useRef(null);

  const ecoImages = [
    "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1",
    "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    "https://images.unsplash.com/photo-1466611653911-95081537e5b7",
    "https://images.unsplash.com/photo-1501004318641-b39e6451bec6",
    "https://images.unsplash.com/photo-1473773508845-188df298d2d1",
    "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09",
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
  ];

  const clickEffect = () => {
    const id = Date.now();

    // generate wheel sparks
    const newSparks = Array.from({ length: 14 }).map((_, i) => ({
      id: id + i,
      angle: (i / 14) * 360,
    }));

    setSparks(newSparks);

    setTimeout(() => navigate("/donate"), 420);
    setTimeout(() => setSparks([]), 900);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 pt-40 overflow-hidden">
      
      <div className="absolute w-[900px] h-[900px] bg-green-500/10 rounded-full blur-[200px]" />

      {/* RANDOM FLOATING ORBS */}
      {ecoImages.map((img, i) => (
        <div
          key={i}
          className="eco-orb"
          style={{
            left: `${10 + Math.random() * 70}%`,
            top: `${18 + Math.random() * 55}%`,
            animationDuration: `${10 + Math.random() * 8}s`,
          }}
        >
          <img src={img} className="w-full h-full object-cover rounded-full" />
        </div>
      ))}

      <div className="relative z-10 max-w-4xl">
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight tracking-tight">
          Sustainable Giving  
          <span className="block text-green-400">
            Made Effortless
          </span>
        </h1>

        <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto">
          Donate unused goods, reduce waste, and create measurable impact
          through verified NGOs near you.
        </p>

        {/* MAIN CORE */}
        <div className="mt-14 flex justify-center">
          <div
            ref={coreRef}
            onClick={clickEffect}
            className="donate-core group"
          >
            {/* Spinning Rim */}
            <div className="rim" />

            <img
              src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
              className="w-full h-full object-cover scale-[1.02]"
            />

            {/* Better Donate Label */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="donate-pill">
                Donate Now
              </div>
            </div>

            {/* Wheel Sparks */}
            {sparks.map((s) => (
              <span
                key={s.id}
                className="spark"
                style={{
                  transform: `rotate(${s.angle}deg) translate(132px)`,
                }}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-12 grid grid-cols-3 gap-6 text-white">
          <div>
            <p className="text-2xl font-bold text-green-400">12K+</p>
            <p className="text-xs text-gray-400">Households</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-400">320+</p>
            <p className="text-xs text-gray-400">NGOs</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-green-400">18 Cities</p>
            <p className="text-xs text-gray-400">Reached</p>
          </div>
        </div>
      </div>

      {/* ===== STYLES ===== */}
      <style jsx>{`

        /* RANDOM FLOAT */
        .eco-orb {
          position: absolute;
          width: 84px;
          height: 84px;
          border-radius: 50%;
          border: 1px solid rgba(255,255,255,.12);
          opacity: 0.88;
          animation: wander infinite ease-in-out,
                     glow 4s infinite ease-in-out;
          filter: drop-shadow(0 0 20px rgba(34,197,94,.25));
        }

        @keyframes wander {
          0% { transform: translate(0,0); }
          25% { transform: translate(18px,-14px); }
          50% { transform: translate(-12px,16px); }
          75% { transform: translate(14px,10px); }
          100% { transform: translate(0,0); }
        }

        @keyframes glow {
          0%,100% { box-shadow: 0 0 12px rgba(34,197,94,.3); }
          50% { box-shadow: 0 0 28px rgba(34,197,94,.6); }
        }

        /* MAIN CORE */
        .donate-core {
          position: relative;
          width: 260px;
          height: 260px;
          border-radius: 50%;
          overflow: hidden;
          cursor: pointer;
          transition: all .4s ease;
          box-shadow: 0 0 80px rgba(34,197,94,.25);
        }

        .donate-core:hover {
          transform: scale(1.02);
        }

        /* Spinning Rim */
        .rim {
          position: absolute;
          inset: 0;
          border-radius: 50%;
          border: 3px solid rgba(34,197,94,.6);
          animation: rimSpin 6s linear infinite;
          pointer-events: none;
        }

        @keyframes rimSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Donate Pill */
        .donate-pill {
          background: rgba(0,0,0,.55);
          backdrop-filter: blur(8px);
          padding: 10px 22px;
          border-radius: 999px;
          color: white;
          font-weight: 600;
          letter-spacing: .5px;
          border: 1px solid rgba(255,255,255,.2);
          transition: all .3s;
        }

        .group:hover .donate-pill {
          background: rgba(0,0,0,.75);
          transform: scale(1.05);
        }

        /* Wheel Sparks */
        .spark {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 5px;
          height: 5px;
          background: #22c55e;
          border-radius: 50%;
          transform-origin: 0 0;
          animation: sparkFly .8s ease-out forwards;
          box-shadow: 0 0 10px #22c55e;
        }

        @keyframes sparkFly {
          from { opacity: 1; }
          to { opacity: 0; transform: rotate(var(--a)) translate(160px); }
        }

      `}</style>
    </section>
  );
}