import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Text } from "@react-three/drei";
import { useMemo } from "react";

function Truck({ position, rotation = 0, color = "#c62fa0" }: { position: [number, number, number]; rotation?: number; color?: string }) {
  return (
    <group position={position} rotation={[0, rotation, 0]}>
      {/* trailer */}
      <mesh position={[0, 0.6, -1.2]} castShadow>
        <boxGeometry args={[2.2, 1.4, 4.6]} />
        <meshStandardMaterial color="#e6e7ec" />
      </mesh>
      {/* cab */}
      <mesh position={[0, 0.7, 1.6]} castShadow>
        <boxGeometry args={[2, 1.6, 1.6]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {/* windshield */}
      <mesh position={[0, 1.1, 2.41]}>
        <boxGeometry args={[1.6, 0.6, 0.05]} />
        <meshStandardMaterial color="#87ceeb" />
      </mesh>
      {/* wheels */}
      {[[ -0.9,0.2,2.2],[0.9,0.2,2.2],[-0.9,0.2,-2.8],[0.9,0.2,-2.8],[-0.9,0.2,-0.5],[0.9,0.2,-0.5]].map((w,i)=>(
        <mesh key={i} position={w as [number,number,number]} rotation={[Math.PI/2,0,0]}>
          <cylinderGeometry args={[0.28,0.28,0.25,16]} />
          <meshStandardMaterial color="#1a1d23" />
        </mesh>
      ))}
    </group>
  );
}

function Hotspot({ position, label, onClick }: { position: [number, number, number]; label: string; onClick: () => void }) {
  return (
    <group position={position}>
      <mesh onClick={onClick} onPointerOver={(e)=>{ (e.object as any).scale.set(1.2,1.2,1.2); }} onPointerOut={(e)=>{ (e.object as any).scale.set(1,1,1); }}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshStandardMaterial color="#c62fa0" emissive="#c62fa0" emissiveIntensity={0.6} />
      </mesh>
      <Text position={[0, 0.7, 0]} fontSize={0.25} color="#ffffff" anchorX="center" outlineWidth={0.02} outlineColor="#000">
        {label}
      </Text>
    </group>
  );
}

export default function TerminalScene({ onNavigate }: { onNavigate: (to: string) => void }) {
  const prefersReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <Canvas shadows camera={{ position: [12, 8, 12], fov: 50 }} className="w-full h-full">
      <color attach="background" args={["#0e1014"]} />
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 15, 8]} intensity={1.1} castShadow />
      <Stars radius={60} depth={40} count={prefersReduced ? 0 : 2000} factor={3} saturation={0} fade speed={0.5} />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[60, 60]} />
        <meshStandardMaterial color="#1a1d23" />
      </mesh>
      {/* Road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
        <planeGeometry args={[8, 50]} />
        <meshStandardMaterial color="#374151" />
      </mesh>
      {/* Lane markings */}
      {Array.from({ length: 25 }).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -24 + i * 2]}>
          <planeGeometry args={[0.3, 1]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
      ))}

      {/* Warehouse */}
      <mesh position={[-9, 2, -8]} castShadow>
        <boxGeometry args={[12, 4, 8]} />
        <meshStandardMaterial color="#555c6d" />
      </mesh>
      <Text position={[-9, 4.5, -8]} fontSize={0.6} color="#ffffff">Warehouse</Text>

      {/* HQ */}
      <mesh position={[9, 2.5, -8]} castShadow>
        <boxGeometry args={[10, 5, 8]} />
        <meshStandardMaterial color="#a02d8c" />
      </mesh>
      <Text position={[9, 5.5, -8]} fontSize={0.6} color="#ffffff">HQ</Text>

      {/* Trucks parked */}
      <Truck position={[-4, 0, -6]} rotation={Math.PI} />
      <Truck position={[0, 0, -10]} rotation={Math.PI} color="#a02d8c" />
      <Truck position={[4, 0, -6]} rotation={Math.PI} />
      <Truck position={[-2, 0, 6]} rotation={0} />

      {/* Hotspots */}
      <Hotspot position={[-9, 4.8, -8]} label="Warehouse" onClick={() => onNavigate("about")} />
      <Hotspot position={[9, 6, -8]} label="HQ" onClick={() => onNavigate("about")} />
      <Hotspot position={[0, 3, -14]} label="Events" onClick={() => onNavigate("events")} />
      <Hotspot position={[6, 3, 6]} label="Careers" onClick={() => onNavigate("careers")} />
      <Hotspot position={[-6, 3, 6]} label="Impact" onClick={() => onNavigate("impact")} />

      <OrbitControls enablePan={false} minDistance={8} maxDistance={30} maxPolarAngle={Math.PI / 2.1} />
    </Canvas>
  );
}
