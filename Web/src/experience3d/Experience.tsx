import { lazy, Suspense, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useExperience } from "@/store/experience";
import LoadingScreen from "./LoadingScreen";
import { Canvas } from "@react-three/fiber";

const World = lazy(() => import("./World"));

export default function Experience() {
  const { loading, entered, skipped, skip, enter, selectedZone, selectZone, mode } = useExperience();
  const navigate = useNavigate();
  const { locale = "en" } = useParams();

  useEffect(() => {
    if (sessionStorage.getItem("wtfc3d") === "done") enter();
  }, [enter]);

  useEffect(() => {
    if (entered || skipped) sessionStorage.setItem("wtfc3d", "done");
  }, [entered, skipped]);

  const handleNavigate = (path: string) => {
    enter();
    navigate(`/${locale}/${path}`);
  };

  if (skipped || entered) return null;
  if (loading) return <LoadingScreen />;

  return (
    <div className="fixed inset-0 z-40 bg-night">
      <Suspense fallback={<div className="w-full h-full bg-night" />}>
        <Canvas shadows camera={{ position: [0, 22, 30], fov: 50 }} className="w-full h-full">
          <World />
        </Canvas>
      </Suspense>

      {/* HUD */}
      <div className="absolute top-4 right-4 z-50 flex gap-2">
        <button onClick={() => skip()} className="bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-full backdrop-blur">
          Skip 3D experience
        </button>
        <button
          onClick={() => useExperience.getState().setTrafficEnabled(!useExperience.getState().trafficEnabled)}
          className="bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2 rounded-full backdrop-blur"
        >
          Traffic
        </button>
      </div>
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-50 text-white/70 text-sm text-center pointer-events-none">
        Drag to orbit · Click glowing hotspots to explore
      </div>

      {/* Building panel */}
      {selectedZone && (
        <div className="absolute left-4 top-20 z-50 w-full max-w-md bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-6">
          <div className="flex justify-between items-start mb-3">
            <h2 className="text-2xl font-bold text-ink capitalize">{selectedZone}</h2>
            <button onClick={() => selectZone(null)} className="text-muted hover:text-ink">✕</button>
          </div>
          <p className="text-body mb-4">
            {selectedZone === "about" && "Women's Trucking Federation of Canada — diversity that delivers."}
            {selectedZone === "events" && "Upcoming WTFC events across Canada."}
            {selectedZone === "careers" && "Career opportunities in Canadian trucking."}
            {selectedZone === "store" && "Official WTFC merchandise."}
            {selectedZone === "impact" && "Our outcomes and transparency."}
            {selectedZone === "partners" && "Corporate partners supporting WTFC."}
          </p>
          <button
            onClick={() => handleNavigate(selectedZone === "about" ? "about" : selectedZone === "events" ? "events" : selectedZone === "careers" ? "careers" : selectedZone === "store" ? "store" : selectedZone === "impact" ? "impact" : selectedZone === "partners" ? "partners" : "")}
            className="bg-brand-500 text-white px-5 py-2.5 rounded-full font-semibold"
          >
            Open full page
          </button>
        </div>
      )}
    </div>
  );
}
