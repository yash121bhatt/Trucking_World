import { useRef, useState, useMemo, useEffect } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, Text, Sky, Stars, Environment } from "@react-three/drei";
import { EffectComposer, Bloom, Vignette } from "@react-three/postprocessing";
import * as THREE from "three";
import { useExperience } from "@/store/experience";
import { asphaltTexture, grassTexture, brickTexture, metalTexture } from "./proceduralTextures";

const PALETTE = ["#c62fa0", "#a02d8c", "#2b6cb0", "#1f9d6b"];

type Agent = {
  id: number;
  route: THREE.Vector3[];
  seg: number;
  t: number;
  speed: number;
  state: "drive" | "park" | "leave" | "wait";
  color: string;
  timer: number;
  done: boolean;
  preparedLeave: boolean;
  pos: THREE.Vector3;
  size: "small" | "big";
  bayIndex: number;
};

function Truck({ agent, siblings }: { agent: Agent; siblings: React.MutableRefObject<Agent[]> }) {
  const scale = agent.size === "small" ? 0.72 : 1;
  const group = useRef<THREE.Group>(null);
  const wheelRefs = useRef<THREE.Group[]>([]);
  useFrame((_, delta) => {
    if (agent.done) return;
    if (agent.state === "wait") {
      // hold position
      if (group.current) group.current.position.copy(agent.pos);
      return;
    }
    if (agent.state === "drive" || agent.state === "leave") {
      const p0 = agent.route[agent.seg];
      const p1 = agent.route[agent.seg + 1];
      const dir = p1.clone().sub(p0).normalize();
      // collision avoidance: slow if another truck ahead and close
      let factor = 1;
      const candidate = p0.clone().lerp(p1, Math.min(1, agent.t + delta * agent.speed));
      for (const other of siblings.current) {
        if (other === agent || other.done || !other.pos) continue;
        const d = candidate.distanceTo(other.pos);
        const toOther = other.pos.clone().sub(candidate);
        const ahead = toOther.dot(dir) > 0;
        if (ahead) {
          if (d < 14) factor = 0;
          else if (d < 18) factor = Math.min(factor, (d - 14) / 4.0);
        }
      }
      agent.t += delta * agent.speed * factor;
      if (agent.t >= 1) {
        agent.seg += 1;
        agent.t = 0;
        if (agent.seg >= agent.route.length - 1) {
          if (agent.state === "drive") {
            // hold at junction if another truck close
            const junctionOccupied = siblings.current.some((o) => o !== agent && !o.done && o.pos && o.pos.distanceTo(agent.pos) < 14);
            if (junctionOccupied) {
              agent.seg = agent.route.length - 1;
              agent.t = 1;
              return;
            }
            agent.state = "wait";
          } else {
            agent.done = true;
          }
        }
      }
      if (!agent.done && agent.seg < agent.route.length - 1) {
        const pp0 = agent.route[agent.seg];
        const pp1 = agent.route[agent.seg + 1];
        const pos = pp0.clone().lerp(pp1, agent.t);
        agent.pos.copy(pos);
        if (group.current) {
          group.current.position.copy(pos);
          const ddir = pp1.clone().sub(pp0);
          group.current.rotation.y = Math.atan2(ddir.x, ddir.z);
          group.current.position.y = 0.05 + Math.sin(performance.now()*0.008 + agent.id)*0.02;
        }
        wheelRefs.current.forEach((w) => { w.rotation.x -= delta * agent.speed * 4; });
      }
    } else if (agent.state === "park") {
      agent.timer -= delta;
      if (agent.timer <= 0) {
        agent.state = "leave";
      }
    }
  });

  return (
    <group ref={group} scale={scale}>
      {/* frame / chassis */}
      <mesh position={[0, 0.35, 0.5]} castShadow>
        <boxGeometry args={[1.1, 0.25, 12.5]} />
        <meshStandardMaterial color="#1f2937" metalness={0.5} roughness={0.5} />
      </mesh>

      {/* engine hood (long nose) */}
      <mesh position={[0, 0.85, 5.0]} castShadow>
        <boxGeometry args={[1.9, 0.9, 2.6]} />
        <meshStandardMaterial color={agent.color} metalness={0.2} roughness={0.35} />
      </mesh>
      {/* hood slope */}
      <mesh position={[0, 1.35, 4.0]} rotation={[0.35, 0, 0]} castShadow>
        <boxGeometry args={[1.9, 0.1, 1.2]} />
        <meshStandardMaterial color={agent.color} />
      </mesh>
      {/* grille */}
      <mesh position={[0, 0.75, 6.35]}>
        <boxGeometry args={[1.6, 0.7, 0.12]} />
        <meshStandardMaterial color="#111827" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* grille bars */}
      {Array.from({ length: 6 }).map((_, i) => (
        <mesh key={i} position={[-0.65 + i * 0.26, 0.75, 6.42]}>
          <boxGeometry args={[0.08, 0.6, 0.05]} />
          <meshStandardMaterial color="#374151" />
        </mesh>
      ))}
      {/* headlights */}
      <mesh position={[-0.7, 0.75, 6.4]}>
        <boxGeometry args={[0.3, 0.25, 0.08]} />
        <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={1.0} />
      </mesh>
      <mesh position={[0.7, 0.75, 6.4]}>
        <boxGeometry args={[0.3, 0.25, 0.08]} />
        <meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={1.0} />
      </mesh>
      {/* bumper */}
      <mesh position={[0, 0.45, 6.5]}>
        <boxGeometry args={[2.1, 0.25, 0.25]} />
        <meshStandardMaterial color="#9ca3af" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* front fenders */}
      {[-1.05, 1.05].map((x, i) => (
        <mesh key={i} position={[x, 0.7, 4.6]}>
          <boxGeometry args={[0.5, 0.6, 2.0]} />
          <meshStandardMaterial color={agent.color} />
        </mesh>
      ))}

      {/* cab */}
      <mesh position={[0, 1.5, 2.6]} castShadow>
        <boxGeometry args={[2.0, 1.7, 1.6]} />
        <meshStandardMaterial color={agent.color} metalness={0.2} roughness={0.35} />
      </mesh>
      {/* cab roof */}
      <mesh position={[0, 2.45, 2.6]}>
        <boxGeometry args={[2.05, 0.15, 1.65]} />
        <meshStandardMaterial color={agent.color} />
      </mesh>
      {/* windshield */}
      <mesh position={[0, 1.75, 3.42]} rotation={[-0.3, 0, 0]}>
        <planeGeometry args={[1.7, 0.9]} />
        <meshPhysicalMaterial color="#87ceeb" transparent opacity={0.5} roughness={0.05} transmission={0.7} />
      </mesh>
      {/* side windows */}
      {[-1.01, 1.01].map((x, i) => (
        <mesh key={i} position={[x, 1.6, 2.6]} rotation={[0, x < 0 ? -Math.PI/2 : Math.PI/2, 0]}>
          <planeGeometry args={[1.3, 0.7]} />
          <meshPhysicalMaterial color="#87ceeb" transparent opacity={0.45} roughness={0.05} transmission={0.6} />
        </mesh>
      ))}
      {/* sleeper */}
      <mesh position={[0, 1.6, 1.3]} castShadow>
        <boxGeometry args={[2.0, 1.5, 1.4]} />
        <meshStandardMaterial color={agent.color} metalness={0.2} roughness={0.35} />
      </mesh>
      {/* exhaust stacks */}
      {[-0.85, 0.85].map((x, i) => (
        <mesh key={i} position={[x, 2.6, 2.0]}>
          <cylinderGeometry args={[0.07, 0.07, 1.6, 8]} />
          <meshStandardMaterial color="#9ca3af" metalness={0.7} roughness={0.25} />
        </mesh>
      ))}
      {/* fuel tanks */}
      {[-1.15, 1.15].map((x, i) => (
        <mesh key={i} position={[x, 0.55, 1.0]} rotation={[0, 0, Math.PI/2]}>
          <cylinderGeometry args={[0.25, 0.25, 1.6, 12]} />
          <meshStandardMaterial color="#6b7280" metalness={0.6} roughness={0.3} />
        </mesh>
      ))}
      {/* mirrors */}
      {[-1.15, 1.15].map((x, i) => (
        <group key={i} position={[x, 1.7, 3.2]}>
          <mesh>
            <boxGeometry args={[0.08, 0.35, 0.12]} />
            <meshStandardMaterial color="#374151" />
          </mesh>
          <mesh position={[0, 0, 0.2]}>
            <boxGeometry args={[0.02, 0.25, 0.2]} />
            <meshStandardMaterial color="#87ceeb" transparent opacity={0.6} />
          </mesh>
        </group>
      ))}

      {/* trailer */}
      <mesh position={[0, 0.55, -4.0]} castShadow receiveShadow>
        <boxGeometry args={[2.35, 0.25, 7.5]} />
        <meshStandardMaterial color="#1f2937" metalness={0.5} roughness={0.5} />
      </mesh>
      <mesh position={[0, 1.4, -4.0]} castShadow>
        <boxGeometry args={[2.3, 1.5, 7.4]} />
        <meshStandardMaterial color="#f3f4f6" metalness={0.1} roughness={0.5} />
      </mesh>
      {/* trailer doors */}
      <mesh position={[0, 1.4, -7.72]}>
        <boxGeometry args={[2.2, 1.4, 0.1]} />
        <meshStandardMaterial color="#d1d5db" />
      </mesh>
      {/* trailer lights */}
      {[-0.9, 0.9].map((x, i) => (
        <mesh key={i} position={[x, 1.4, -7.78]}>
          <boxGeometry args={[0.25, 0.2, 0.06]} />
          <meshStandardMaterial color="#ef4444" emissive="#ef4444" emissiveIntensity={0.7} />
        </mesh>
      ))}

      {/* wheels */}
      {[[ -1.05,0.28,5.0],[1.05,0.28,5.0],[-1.05,0.28,3.8],[1.05,0.28,3.8],[-1.05,0.28,-1.0],[1.05,0.28,-1.0],[-1.05,0.28,-3.0],[1.05,0.28,-3.0],[-1.05,0.28,-5.5],[1.05,0.28,-5.5],[-1.05,0.28,-6.5],[1.05,0.28,-6.5]].map((w,i)=>(
        <group key={i} position={w as [number,number,number]} rotation={[0,0,Math.PI/2]} ref={(el)=>{ if (el) wheelRefs.current[i]=el; }}>
          <mesh rotation={[Math.PI/2,0,0]}>
            <cylinderGeometry args={[0.34,0.34,0.32,18]} />
            <meshStandardMaterial color="#0b0f14" roughness={0.9} />
          </mesh>
          <mesh rotation={[Math.PI/2,0,0]}>
            <cylinderGeometry args={[0.2,0.2,0.34,12]} />
            <meshStandardMaterial color="#6b7280" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh rotation={[Math.PI/2,0,0]}>
            <torusGeometry args={[0.34,0.04,8,24]} />
            <meshStandardMaterial color="#05070a" roughness={0.95} />
          </mesh>
        </group>
      ))}
      <Text position={[0, 2.7, 2.6]} fontSize={0.28} color="#ffffff" anchorX="center" outlineWidth={0.02} outlineColor="#000">
        WTFC
      </Text>
    </group>
  );
}


function Pedestrian({ start, color, speed = 0.4, agentsRef }: { start: [number, number, number]; color: string; speed?: number; agentsRef?: React.MutableRefObject<Agent[]> }) {
  const group = useRef<THREE.Group>(null);
  const leftLeg = useRef<THREE.Group>(null);
  const rightLeg = useRef<THREE.Group>(null);
  const leftArm = useRef<THREE.Group>(null);
  const rightArm = useRef<THREE.Group>(null);
  const t = useRef(0);
  useFrame((_, delta) => {
    if (!group.current) return;
    const nearTruck = agentsRef?.current?.some((a) => !a.done && a.pos && group.current && a.pos.distanceTo(group.current.position) < 5);
    const effectiveSpeed = nearTruck ? 0 : speed;
    t.current += delta * effectiveSpeed;
    group.current.position.x = start[0] + Math.sin(t.current) * 2;
    group.current.position.z = start[2] + Math.cos(t.current * 0.7) * 1.5;
    group.current.rotation.y = Math.atan2(Math.cos(t.current)*2*speed, -Math.sin(t.current*0.7)*1.5*speed) + Math.PI/2;
    const swing = Math.sin(t.current * 4) * 0.6;
    if (leftLeg.current) leftLeg.current.rotation.x = swing;
    if (rightLeg.current) rightLeg.current.rotation.x = -swing;
    if (leftArm.current) leftArm.current.rotation.x = -swing * 0.7;
    if (rightArm.current) rightArm.current.rotation.x = swing * 0.7;
  });
  return (
    <group ref={group} position={start}>
      {/* body / dress */}
      <mesh position={[0, 0.9, 0]} castShadow>
        <cylinderGeometry args={[0.22, 0.28, 0.9, 12]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      {/* skirt flare */}
      <mesh position={[0, 0.55, 0]}>
        <cylinderGeometry args={[0.28, 0.38, 0.35, 12]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>
      {/* head */}
      <mesh position={[0, 1.5, 0]} castShadow>
        <sphereGeometry args={[0.18, 12, 12]} />
        <meshStandardMaterial color="#f3d5b5" roughness={0.7} />
      </mesh>
      {/* hair */}
      <mesh position={[0, 1.62, -0.05]}>
        <sphereGeometry args={[0.2, 12, 12, 0, Math.PI*2, 0, Math.PI/2]} />
        <meshStandardMaterial color="#1f2937" roughness={0.8} />
      </mesh>
      {/* legs */}
      <group ref={leftLeg} position={[-0.12, 0.4, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.4, 8]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>
      </group>
      <group ref={rightLeg} position={[0.12, 0.4, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.4, 8]} />
          <meshStandardMaterial color="#1f2937" />
        </mesh>
      </group>
      {/* arms */}
      <group ref={leftArm} position={[-0.28, 1.0, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.36, 8]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
      <group ref={rightArm} position={[0.28, 1.0, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <cylinderGeometry args={[0.04, 0.04, 0.36, 8]} />
          <meshStandardMaterial color={color} />
        </mesh>
      </group>
    </group>
  );
}

function Traffic({ agentsRef }: { agentsRef: React.MutableRefObject<Agent[]> }) {
  const { quality, trafficEnabled } = useExperience();
  const max = quality === "high" ? 3 : 2;
  const [agents, setAgents] = useState<Agent[]>([]);
  const occupiedBays = useRef<Set<number>>(new Set());
  agentsRef.current = agents;
  const spawnTimer = useRef(0);
  const idCounter = useRef(0);

  const entryRoute = useMemo(() => [
    new THREE.Vector3(0, 0, 24),
    new THREE.Vector3(0, 0, 14),
    new THREE.Vector3(0, 0, 6),
    new THREE.Vector3(-4, 0, 2),
    new THREE.Vector3(-4, 0, -4),
  ], []);
  const exitRoute = useMemo(() => [
    new THREE.Vector3(-4, 0, -4),
    new THREE.Vector3(-4, 0, 2),
    new THREE.Vector3(0, 0, 6),
    new THREE.Vector3(0, 0, 14),
    new THREE.Vector3(0, 0, 24),
  ], []);

  useFrame((_, delta) => {
    if (!trafficEnabled) return;
    // handle wait -> assign free bay
    agents.forEach((a) => {
      if (a.state === "wait" && a.bayIndex < 0) {
        const bays = [-8, 0, 8];
        let free = -1;
        for (let i = 0; i < bays.length; i++) {
          if (!occupiedBays.current.has(i)) { free = i; break; }
        }
        if (free >= 0) {
          a.bayIndex = free;
          occupiedBays.current.add(free);
          const bayX = bays[free];
          a.route = [a.pos.clone(), new THREE.Vector3(bayX, 0, -12)];
          a.seg = 0;
          a.t = 0;
          a.state = "park";
          a.timer = 5 + Math.random() * 3;
        }
      }
      if (a.state === "park") {
        a.timer -= delta; // handled in Truck? no, handle here
      }
    });
    // prepare leave routes
    agents.forEach((a) => {
      if (a.state === "leave" && !a.preparedLeave) {
        if (a.bayIndex >= 0) occupiedBays.current.delete(a.bayIndex);
        // find which bay x from last drive point? use agent.pos x
        const bayX = Math.round(a.pos.x / 8) * 8;
        const clamped = Math.max(-8, Math.min(8, bayX));
        a.route = [new THREE.Vector3(clamped,0,-12), ...exitRoute.map((v)=>v.clone())];
        a.seg = 0;
        a.t = 0;
        a.preparedLeave = true;
      }
    });
    // remove done
    const alive = agents.filter((a) => !a.done);
    if (alive.length !== agents.length) setAgents(alive);
    // spawn
    spawnTimer.current -= delta;
    const spawnBlocked = agents.some((a) => a.pos && a.pos.distanceTo(new THREE.Vector3(0,0,24)) < 15);
    const bigCount = agents.filter(a=>a.size==="big").length;
    const smallCount = agents.filter(a=>a.size==="small").length;
    const wantBig = bigCount < 2 && Math.random() < 0.35;
    const canSpawn = wantBig ? bigCount < 2 : smallCount < 2;
    if (spawnTimer.current <= 0 && alive.length < 4 && !spawnBlocked && canSpawn) {
      spawnTimer.current = 2.5 + Math.random() * 2;
      const a: Agent = {
        id: idCounter.current++,
        route: entryRoute.map((v) => v.clone()),
        seg: 0,
        t: 0,
        speed: 0.22 + Math.random() * 0.06,
        state: "drive",
        color: PALETTE[Math.floor(Math.random() * PALETTE.length)],
        timer: 0,
        done: false,
        preparedLeave: false,
        pos: new THREE.Vector3(0,0,24),
        size: wantBig ? "big" : "small",
        bayIndex: -1,
      };
      setAgents((prev) => [...prev, a]);
    }
  });

  return (
    <>
      {agents.map((a) => (
        <Truck key={a.id} agent={a} siblings={agentsRef} />
      ))}
    </>
  );
}

function Hotspot({ position, label, onClick }: { position: [number, number, number]; label: string; onClick: () => void }) {
  return (
    <group position={position}>
      <mesh onClick={onClick} onPointerOver={(e) => (e.object as any).scale.set(1.3, 1.3, 1.3)} onPointerOut={(e) => (e.object as any).scale.set(1, 1, 1)}>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial color="#c62fa0" emissive="#c62fa0" emissiveIntensity={0.7} />
      </mesh>
      <Text position={[0, 0.9, 0]} fontSize={0.3} color="#ffffff" anchorX="center" outlineWidth={0.02} outlineColor="#000">
        {label}
      </Text>
    </group>
  );
}

function Storefront({ position, color, label, onClick }: { position: [number, number, number]; color: string; label: string; onClick: () => void }) {
  return (
    <group position={position} onClick={onClick}>
      {/* back wall */}
      <mesh position={[0, 2, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[7, 4, 0.3]} />
        <meshStandardMaterial map={brickTexture()} roughness={0.8} />
      </mesh>
      {/* side walls */}
      <mesh position={[-3.35, 2, 0]} castShadow>
        <boxGeometry args={[0.3, 4, 2.4]} />
        <meshStandardMaterial map={brickTexture()} roughness={0.8} />
      </mesh>
      <mesh position={[3.35, 2, 0]} castShadow>
        <boxGeometry args={[0.3, 4, 2.4]} />
        <meshStandardMaterial map={brickTexture()} roughness={0.8} />
      </mesh>
      {/* roof */}
      <mesh position={[0, 4.3, -0.2]} castShadow>
        <boxGeometry args={[7.6, 0.5, 3]} />
        <meshStandardMaterial color="#1f2937" roughness={0.7} />
      </mesh>
      {/* awning */}
      <mesh position={[0, 3.2, 1.0]} rotation={[0.3, 0, 0]} castShadow>
        <boxGeometry args={[7, 0.15, 1.6]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>
      {/* glass front */}
      <mesh position={[0, 1.6, 0.9]}>
        <planeGeometry args={[6.2, 2.6]} />
        <meshPhysicalMaterial color="#87ceeb" transparent opacity={0.35} roughness={0.1} metalness={0.1} transmission={0.6} />
      </mesh>
      {/* door */}
      <mesh position={[0, 1.2, 1.0]}>
        <boxGeometry args={[1.2, 2.4, 0.1]} />
        <meshStandardMaterial color="#374151" />
      </mesh>
      {/* windows */}
      {[-2.2, 2.2].map((x, i) => (
        <mesh key={i} position={[x, 1.8, 1.0]}>
          <boxGeometry args={[1.4, 1.4, 0.1]} />
          <meshPhysicalMaterial color="#87ceeb" transparent opacity={0.4} roughness={0.1} transmission={0.5} />
        </mesh>
      ))}
      {/* sign board */}
      <mesh position={[0, 4.9, 0.1]}>
        <planeGeometry args={[4.0, 0.9]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.2} />
      </mesh>
      <Text position={[0, 4.9, 0.15]} fontSize={0.45} color="#1a1d23" anchorX="center" outlineWidth={0} fontWeight="bold">
        {label}
      </Text>
      <Text position={[0, 0.6, 1.05]} fontSize={0.3} color="#ffffff" anchorX="center" outlineWidth={0.02} outlineColor="#000">
        Click to enter
      </Text>
    </group>
  );
}

export default function World() {
  const { quality, setMode, mode } = useExperience();
  const { camera } = useThree();
  const introRef = useRef(0);
  const introDone = useRef(false);

  useEffect(() => {
    camera.position.set(0, 22, 30);
  }, [camera]);

  useFrame((_, delta) => {
    if (introDone.current) return;
    introRef.current += delta;
    const t = Math.min(1, introRef.current / 2.5);
    const ease = t * t * (3 - 2 * t);
    camera.position.set(0, 22 - 14 * ease, 30 - 18 * ease);
    camera.lookAt(0, 0, 0);
    if (t >= 1) {
      introDone.current = true;
      setMode("free");
    }
  });

  const low = quality === "low";
  const agentsRef = useRef<Agent[]>([]);
  const asphalt = useMemo(() => asphaltTexture(), []);
  const grass = useMemo(() => grassTexture(), []);
  const brick = useMemo(() => brickTexture(), []);
  const metal = useMemo(() => metalTexture(), []);

  return (
    <>
      <color attach="background" args={["#87ceeb"]} />
      <fog attach="fog" args={["#cfe8ff", 30, 80]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[20, 30, 10]} intensity={1.2} castShadow={!low} shadow-mapSize-width={low ? 512 : 1024} shadow-mapSize-height={low ? 512 : 1024} />
      <pointLight position={[-20,6,0]} intensity={0.6} color="#c62fa0" />
      <pointLight position={[20,6,0]} intensity={0.6} color="#2b6cb0" />
      {!low && <Stars radius={80} depth={40} count={1500} factor={3} saturation={0} fade speed={0.3} />}
      <Sky sunPosition={[100, 20, 100]} />
      <Environment preset="city" />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[120, 120]} />
        <meshStandardMaterial map={grass} roughness={0.9} />
      </mesh>
      {/* Asphalt yard */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, -2]}>
        <planeGeometry args={[60, 50]} />
        <meshStandardMaterial map={asphalt} roughness={0.8} />
      </mesh>
      {/* Main road */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[10, 60]} />
        <meshStandardMaterial map={asphalt} roughness={0.7} />
      </mesh>
      {/* Lane markings */}
      {Array.from({ length: 30 }).map((_, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, -28 + i * 2]}>
          <planeGeometry args={[0.4, 1.2]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
      ))}

      {/* Parking bays */}
      {[-12, -8, -4, 0, 4, 8, 12].map((x, i) => (
        <group key={i} position={[x, 0.02, -12]}>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[3.2, 6]} />
            <meshStandardMaterial color="#444" />
          </mesh>
        </group>
      ))}

      {/* Buildings */}
      <Storefront position={[-14, 0, -14]} color="#a02d8c" label="About / HQ" onClick={() => useExperience.getState().selectZone("about")} />
      <Storefront position={[14, 0, -14]} color="#555c6d" label="Partners" onClick={() => useExperience.getState().selectZone("partners")} />
      <Storefront position={[-14, 0, 10]} color="#2b6cb0" label="Events" onClick={() => useExperience.getState().selectZone("events")} />
      <Storefront position={[14, 0, 10]} color="#1f9d6b" label="Careers" onClick={() => useExperience.getState().selectZone("careers")} />
      <Storefront position={[0, 0, -20]} color="#c62fa0" label="Store" onClick={() => useExperience.getState().selectZone("store")} />
      <Storefront position={[0, 0, 14]} color="#7d2169" label="Impact" onClick={() => useExperience.getState().selectZone("impact")} />


      {/* Parked trucks in bays */}
      {[-12, -4, 4, 12].map((x, i) => (
        <group key={i} position={[x, 0, -12]} rotation={[0, Math.PI, 0]}>
          <mesh position={[0, 0.6, -1.2]} castShadow>
            <boxGeometry args={[2.2, 1.4, 4.6]} />
            <meshStandardMaterial color="#e6e7ec" />
          </mesh>
          <mesh position={[0, 0.7, 1.6]} castShadow>
            <boxGeometry args={[2, 1.6, 1.6]} />
            <meshStandardMaterial color={PALETTE[i % PALETTE.length]} />
          </mesh>
        </group>
      ))}

      {/* Streetlights */}
      {[-18,-6,6,18].map((x,i)=>(
        <group key={i} position={[x,0,8]}>
          <mesh position={[0,2.5,0]}><cylinderGeometry args={[0.08,0.12,5,8]} /><meshStandardMaterial color="#374151" /></mesh>
          <mesh position={[0,5.2,0]}><sphereGeometry args={[0.25,12,12]} /><meshStandardMaterial color="#fde68a" emissive="#fde68a" emissiveIntensity={1.2} /></mesh>
        </group>
      ))}
      {/* Containers */}
      {[-20,20].map((x,i)=>(
        <mesh key={i} position={[x,1.2,-6]} castShadow>
          <boxGeometry args={[2.4,2.4,6]} />
          <meshStandardMaterial color={i%2===0?"#1f9d6b":"#2b6cb0"} metalness={0.3} roughness={0.6} />
        </mesh>
      ))}
      {/* Barriers */}
      {Array.from({length:12}).map((_,i)=>(
        <mesh key={i} position={[-10+i*1.8,0.4,-16]}>
          <boxGeometry args={[1.6,0.8,0.2]} />
          <meshStandardMaterial color="#facc15" />
        </mesh>
      ))}
      {/* Pedestrians */}
      <Pedestrian start={[-9, 0, 4]} color="#c62fa0" speed={0.5} agentsRef={agentsRef} />
      <Pedestrian start={[9, 0, 2]} color="#2b6cb0" speed={0.45} agentsRef={agentsRef} />
      <Pedestrian start={[-9, 0, -8]} color="#1f9d6b" speed={0.4} agentsRef={agentsRef} />
      <Traffic agentsRef={agentsRef} />

      {mode === "free" && <OrbitControls enablePan={false} minDistance={10} maxDistance={45} maxPolarAngle={Math.PI / 2.1} />}
          <EffectComposer>
        <Bloom intensity={0.6} luminanceThreshold={0.7} luminanceSmoothing={0.3} />
        <Vignette eskil={false} offset={0.15} darkness={0.6} />
      </EffectComposer>
</>
  );
}
