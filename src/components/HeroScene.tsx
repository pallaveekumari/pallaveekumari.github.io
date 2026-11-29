import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useTheme } from "../lib/theme";

/*
  "The system" — a 3D network of nodes (services, apps, databases) wired together,
  with data packets travelling along the wires. It slowly rotates and leans toward the mouse.
*/

const LIME = new THREE.Color("#c6ff3d");
const VIOLET = new THREE.Color("#8b7bff");

let dotTex: THREE.Texture | null = null;
function dotTexture() {
  if (dotTex) return dotTex;
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.35, "rgba(255,255,255,0.9)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  dotTex = new THREE.CanvasTexture(c);
  return dotTex;
}

function seeded(seed: number) {
  return () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
}

function useNetwork(count: number) {
  return useMemo(() => {
    const rnd = seeded(7);
    const pts: THREE.Vector3[] = [];
    // Points on a fuzzy sphere shell (golden-spiral distribution)
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const th = i * Math.PI * (3 - Math.sqrt(5));
      const rad = 2.3 + (rnd() - 0.5) * 0.7;
      pts.push(new THREE.Vector3(Math.cos(th) * r * rad, y * rad, Math.sin(th) * r * rad));
    }
    // Connect each point to its nearest neighbours
    const edges: [number, number][] = [];
    const seen = new Set<string>();
    pts.forEach((p, i) => {
      const near = pts
        .map((q, j) => ({ j, d: p.distanceTo(q) }))
        .filter((o) => o.j !== i)
        .sort((a, b) => a.d - b.d)
        .slice(0, 3);
      near.forEach(({ j }) => {
        const k = i < j ? `${i}-${j}` : `${j}-${i}`;
        if (!seen.has(k)) { seen.add(k); edges.push([i, j]); }
      });
    });
    const linePos = new Float32Array(edges.length * 6);
    edges.forEach(([a, b], e) => {
      linePos.set([pts[a].x, pts[a].y, pts[a].z, pts[b].x, pts[b].y, pts[b].z], e * 6);
    });
    const nodePos = new Float32Array(count * 3);
    const nodeCol = new Float32Array(count * 3);
    const nodeColLight = new Float32Array(count * 3);
    const OLIVE = new THREE.Color("#4a7a00"), INDIGO = new THREE.Color("#6a5af9"), DEEP = new THREE.Color("#2a2550");
    pts.forEach((p, i) => {
      nodePos.set([p.x, p.y, p.z], i * 3);
      const accent = rnd() > 0.82, mix = rnd();
      const c = accent ? LIME : VIOLET.clone().lerp(new THREE.Color("#ffffff"), mix * 0.5);
      const cl = accent ? OLIVE : INDIGO.clone().lerp(DEEP, mix * 0.6);
      nodeCol.set([c.r, c.g, c.b], i * 3);
      nodeColLight.set([cl.r, cl.g, cl.b], i * 3);
    });
    return { pts, edges, linePos, nodePos, nodeCol, nodeColLight, rnd };
  }, [count]);
}

function Network() {
  const group = useRef<THREE.Group>(null);
  const packets = useRef<THREE.Points>(null);
  const core = useRef<THREE.Mesh>(null);
  const { pts, edges, linePos, nodePos, nodeCol, nodeColLight, rnd } = useNetwork(90);
  const light = useTheme() === "light";
  const C = light
    ? { line: "#6a5af9", lineOp: 0.3, packet: "#4a7a00", core: "#4a7a00", coreOp: 0.7, inner: "#6a5af9", blend: THREE.NormalBlending }
    : { line: "#8b7bff", lineOp: 0.22, packet: "#c6ff3d", core: "#c6ff3d", coreOp: 0.55, inner: "#8b7bff", blend: THREE.AdditiveBlending };

  const PACKETS = 46;
  const packetState = useMemo(
    () => Array.from({ length: PACKETS }, () => ({ e: Math.floor(rnd() * edges.length), t: rnd(), s: 0.25 + rnd() * 0.55 })),
    [edges.length, rnd]
  );
  const packetPos = useMemo(() => new Float32Array(PACKETS * 3), []);

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const { x, y } = state.pointer;
    g.rotation.y += dt * 0.08;
    g.rotation.x = THREE.MathUtils.lerp(g.rotation.x, -y * 0.35, 0.04);
    g.rotation.z = THREE.MathUtils.lerp(g.rotation.z, x * 0.15, 0.04);
    g.position.x = THREE.MathUtils.lerp(g.position.x, x * 0.25, 0.04);

    packetState.forEach((p, i) => {
      p.t += dt * p.s;
      if (p.t >= 1) { p.t = 0; p.e = Math.floor(rnd() * edges.length); }
      const [a, b] = edges[p.e];
      const A = pts[a], B = pts[b];
      packetPos[i * 3] = A.x + (B.x - A.x) * p.t;
      packetPos[i * 3 + 1] = A.y + (B.y - A.y) * p.t;
      packetPos[i * 3 + 2] = A.z + (B.z - A.z) * p.t;
    });
    if (packets.current) packets.current.geometry.attributes.position.needsUpdate = true;
    if (core.current) {
      core.current.rotation.x += dt * 0.25;
      core.current.rotation.y -= dt * 0.18;
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.6) * 0.04;
      core.current.scale.setScalar(s);
    }
  });

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePos, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color={C.line} transparent opacity={C.lineOp} />
      </lineSegments>

      <points key={light ? "l" : "d"}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePos, 3]} />
          <bufferAttribute attach="attributes-color" args={[light ? nodeColLight : nodeCol, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.16} map={dotTexture()} alphaTest={0.01} depthWrite={false} vertexColors sizeAttenuation transparent opacity={0.95} />
      </points>

      <points ref={packets} key={light ? "pl" : "pd"}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[packetPos, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.14} map={dotTexture()} color={C.packet} sizeAttenuation transparent opacity={1} blending={C.blend} depthWrite={false} />
      </points>

      {/* the "backend" core */}
      <mesh ref={core}>
        <icosahedronGeometry args={[0.95, 1]} />
        <meshBasicMaterial color={C.core} wireframe transparent opacity={C.coreOp} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.6, 0]} />
        <meshBasicMaterial color={C.inner} wireframe transparent opacity={0.35} />
      </mesh>
    </group>
  );
}

function Placed() {
  const { viewport } = useThree();
  const narrow = viewport.aspect < 1;
  return (
    <group position={narrow ? [0, 1.7, -1.5] : [1.6, 0.3, 0]} scale={narrow ? 0.8 : 1}>
      <Network />
    </group>
  );
}

export default function HeroScene({ active = true }: { active?: boolean }) {
  return (
    <Canvas
      frameloop={active ? "always" : "never"}
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 6.4], fov: 50 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ width: "100%", height: "100%" }}
    >
      <Placed />
    </Canvas>
  );
}
