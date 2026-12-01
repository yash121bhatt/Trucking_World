import { useEffect } from "react";
import { useExperience } from "@/store/experience";

export default function LoadingScreen() {
  const { progress, setProgress, setLoading, skip } = useExperience();
  useEffect(() => {
    if (progress >= 100) {
      const t = setTimeout(() => setLoading(false), 600);
      return () => clearTimeout(t);
    }
    const id = setInterval(() => {
      const next = progress + Math.random() * 8 + 2;
      setProgress(next >= 100 ? 100 : next);
    }, 180);
    return () => clearInterval(id);
  }, [progress, setProgress, setLoading]);

  // drive truck along progress
  const x = -6 + (progress / 100) * 12;

  return (
    <div className="fixed inset-0 z-50 bg-night flex flex-col items-center justify-center text-white">
      <div className="w-full max-w-3xl px-6">
        <div className="text-center mb-8">
          <div className="text-brand-400 font-bold tracking-widest text-sm uppercase">WTFC</div>
          <h2 className="text-2xl sm:text-3xl font-bold mt-2">Entering the terminal</h2>
          <p className="text-white/60 mt-2 text-sm">Loading 3D experience…</p>
        </div>
        {/* Road */}
        <div className="relative h-24 bg-gradient-to-b from-night to-[#1a1d23] rounded-xl overflow-hidden border border-white/10">
          <div className="absolute bottom-4 left-0 right-0 h-1 bg-white/20" />
          <div className="absolute bottom-4 left-0 right-0 h-1 flex gap-8 justify-center">
            {Array.from({ length: 20 }).map((_, i) => (
              <span key={i} className="w-8 h-1 bg-yellow-400/70" />
            ))}
          </div>
          {/* Truck */}
          <div
            className="absolute bottom-5 transition-all duration-200 ease-linear"
            style={{ left: `${((x + 6) / 12) * 100}%`, transform: "translateX(-50%)" }}
          >
            <TruckSVG />
          </div>
        </div>
        <div className="mt-6 flex items-center justify-between text-sm">
          <span className="text-white/70">{Math.round(progress)}%</span>
          <button onClick={skip} className="text-brand-400 hover:text-brand-300 font-medium">
            Skip 3D experience
          </button>
        </div>
        <div className="mt-3 h-1.5 bg-white/10 rounded-full overflow-hidden">
          <div className="h-full bg-brand-500 transition-all duration-200" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

function TruckSVG() {
  return (
    <svg width="64" height="32" viewBox="0 0 64 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="10" width="34" height="14" rx="2" fill="#c62fa0" />
      <rect x="36" y="6" width="20" height="18" rx="2" fill="#a02d8c" />
      <rect x="40" y="9" width="12" height="6" rx="1" fill="#f8c8ea" />
      <circle cx="12" cy="26" r="4" fill="#1a1d23" />
      <circle cx="12" cy="26" r="2" fill="#555c6d" />
      <circle cx="28" cy="26" r="4" fill="#1a1d23" />
      <circle cx="28" cy="26" r="2" fill="#555c6d" />
      <circle cx="46" cy="26" r="4" fill="#1a1d23" />
      <circle cx="46" cy="26" r="2" fill="#555c6d" />
      <text x="6" y="20" fontSize="6" fill="white" fontWeight="bold">WTFC</text>
    </svg>
  );
}
