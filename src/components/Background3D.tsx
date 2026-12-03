/* ═══════════════════════════════════════════════════════════════
   الخلفية التفاعلية:
   • الوضع الداكن → مشهد Three.js: جسيمات + أشكال + إضاءة
     زرقاء/خضراء تتبع الماوس
   • الوضع الفاتح → توهجات CSS خفيفة (أخفّ على الأداء)
═══════════════════════════════════════════════════════════════ */
import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { portfolio } from "../config/portfolio.config";
import { particleCount } from "../lib/env";

const D = portfolio.theme.dark;

function Particles() {
  const ref = useRef<THREE.Points>(null);
  const count = particleCount();

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 34;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 18 - 3;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    const g = ref.current;
    if (!g) return;
    g.rotation.y += delta * 0.02;
    g.rotation.x += ((state.pointer.y * -0.12) - g.rotation.x) * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color={D.primary}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/** إضاءة زرقاء وخضراء تتفاعل مع حركة الماوس */
function Lights() {
  const blue = useRef<THREE.PointLight>(null);
  const green = useRef<THREE.PointLight>(null);
  const intensity = portfolio.effects.lightIntensity;

  useFrame((state) => {
    const { x, y } = state.pointer;
    if (blue.current) {
      blue.current.position.x += (x * 7 - blue.current.position.x) * 0.05;
      blue.current.position.y += (y * 4.5 - blue.current.position.y) * 0.05;
    }
    if (green.current) {
      green.current.position.x += (-x * 6 - green.current.position.x) * 0.05;
      green.current.position.y += (-y * 4.5 - green.current.position.y) * 0.05;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight
        ref={blue}
        color={D.primary}
        intensity={30 * intensity}
        distance={40}
        position={[5, 2, 7]}
      />
      <pointLight
        ref={green}
        color={D.accent}
        intensity={22 * intensity}
        distance={40}
        position={[-5, -2, 6]}
      />
    </>
  );
}

/** مجسم ثلاثي الأبعاد يعكس الإضاءة + حلقة سلكية حوله */
function Core() {
  const solid = useRef<THREE.Mesh>(null);
  const wire = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (solid.current) {
      solid.current.rotation.y += delta * 0.16;
      solid.current.rotation.x += delta * 0.06;
      solid.current.position.y = Math.sin(t * 0.5) * 0.25;
    }
    if (wire.current) {
      wire.current.rotation.y -= delta * 0.07;
      wire.current.rotation.z += delta * 0.04;
      wire.current.position.y = Math.sin(t * 0.5) * 0.25;
    }
  });

  return (
    <group position={[3.6, 0.4, -2.5]}>
      <mesh ref={solid}>
        <icosahedronGeometry args={[1.05, 0]} />
        <meshStandardMaterial
          color="#111c2d"
          flatShading
          roughness={0.32}
          metalness={0.6}
        />
      </mesh>
      <mesh ref={wire}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial
          color={D.primary}
          wireframe
          transparent
          opacity={0.14}
        />
      </mesh>
    </group>
  );
}

/** عنصر سلكي أخضر صغير لعمق بصري إضافي */
function Shard() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (!ref.current) return;
    ref.current.rotation.x += delta * 0.2;
    ref.current.rotation.y += delta * 0.12;
    ref.current.position.y =
      -1.6 + Math.sin(state.clock.elapsedTime * 0.7) * 0.2;
  });
  return (
    <mesh ref={ref} position={[-4.6, -1.6, -4]}>
      <octahedronGeometry args={[0.7, 0]} />
      <meshBasicMaterial color={D.accent} wireframe transparent opacity={0.25} />
    </mesh>
  );
}

function Scene() {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 11], fov: 55 }}
      gl={{ antialias: false, powerPreference: "high-performance" }}
    >
      <Lights />
      <Particles />
      <Core />
      <Shard />
    </Canvas>
  );
}

interface Background3DProps {
  theme: "dark" | "light";
}

export default function Background3D({ theme }: Background3DProps) {
  if (theme === "light") {
    /* وضع فاتح: توهجات هادئة بدل المشهد 3D */
    return (
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden>
        <div
          className="absolute -left-40 top-[-10%] h-[60vmax] w-[60vmax] rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--glow-blue), transparent 62%)",
            opacity: 0.7,
          }}
        />
        <div
          className="absolute -right-40 bottom-[-20%] h-[55vmax] w-[55vmax] rounded-full"
          style={{
            background:
              "radial-gradient(circle, var(--glow-green), transparent 62%)",
            opacity: 0.6,
          }}
        />
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      <Scene />
    </div>
  );
}
