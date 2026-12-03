import { Canvas, useFrame } from '@react-three/fiber';
import { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { cfg, getPalette } from '../lib/portfolio';

interface SceneProps {
  mode: 'dark' | 'light';
  primary: string;
  secondary: string;
  surface: string;
}

function Field({ primary, secondary, surface }: Pick<SceneProps, 'primary' | 'secondary' | 'surface'>) {
  const group = useRef<THREE.Group>(null);
  const blueLight = useRef<THREE.PointLight>(null);
  const settings = cfg.effects.threeD;
  const speed = Math.max(0.25, cfg.effects.speed);

  const positions = useMemo(() => {
    const count = Math.round(settings.particleCount * cfg.effects.density);
    const array = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.4 + Math.random() * 5.2;
      const angle = Math.random() * Math.PI * 2;
      array[i * 3] = Math.cos(angle) * radius;
      array[i * 3 + 1] = (Math.random() - 0.5) * 6.2;
      array[i * 3 + 2] = Math.sin(angle) * radius - 1;
    }
    return array;
  }, [settings.particleCount]);

  const satellites = useMemo(() => {
    const count = Math.max(2, Math.round(settings.geometryDensity * cfg.effects.density));
    return Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2;
      return {
        position: [Math.cos(angle) * 3.4, Math.sin(angle * 1.7) * 1.7, Math.sin(angle) * 1.5 - 1] as [number, number, number],
        scale: 0.12 + (i % 3) * 0.055,
        speed: 0.3 + (i % 4) * 0.12,
      };
    });
  }, [settings.geometryDensity]);

  useFrame(({ clock, pointer }, delta) => {
    if (!group.current) return;
    const t = clock.getElapsedTime();
    if (settings.autoRotate) {
      group.current.rotation.y += (delta * settings.rotationSpeed) / speed;
      group.current.rotation.x = Math.sin(t * 0.18) * 0.06;
    }
    const influence = settings.mouseInfluence;
    group.current.position.x = THREE.MathUtils.lerp(group.current.position.x, pointer.x * influence, 0.045);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, pointer.y * influence * 0.6, 0.045);
    if (blueLight.current) {
      blueLight.current.position.x = pointer.x * 4.5;
      blueLight.current.position.y = pointer.y * 3.2;
    }
  });

  return (
    <group ref={group}>
      <mesh rotation={[0.35, 0.2, 0.1]}>
        <icosahedronGeometry args={[1.72, 1]} />
        <meshStandardMaterial
          color={primary}
          wireframe
          transparent
          opacity={settings.wireframeOpacity}
          roughness={0.35}
          metalness={0.7}
        />
      </mesh>
      <mesh rotation={[0.9, 0.4, 0.2]} scale={0.82}>
        <torusKnotGeometry args={[0.92, 0.16, 90, 12]} />
        <meshStandardMaterial color={surface} metalness={0.92} roughness={0.22} emissive={primary} emissiveIntensity={0.12} />
      </mesh>
      <mesh rotation={[1.35, 0.2, 0]} scale={1.16}>
        <torusGeometry args={[1.92, 0.006, 4, 120]} />
        <meshBasicMaterial color={secondary} transparent opacity={0.55} />
      </mesh>
      {satellites.map((satellite, i) => (
        <mesh key={i} position={satellite.position} scale={satellite.scale} rotation={[i * 0.6, i * 0.4, 0]}>
          <octahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={i % 2 === 0 ? primary : secondary} metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color={primary} size={0.022} transparent opacity={0.55} sizeAttenuation depthWrite={false} />
      </points>
      <pointLight ref={blueLight} position={[3, 2, 3]} intensity={28 * cfg.theme.lighting.intensity} color={primary} distance={14} />
      <pointLight position={[-4, -2, 1]} intensity={16 * cfg.theme.lighting.intensity} color={secondary} distance={12} />
    </group>
  );
}

export default function HeroScene({ mode, primary, secondary, surface }: SceneProps) {
  const palette = getPalette(mode);
  const dpr: [number, number] = [1, Math.min(cfg.effects.maxDpr, 1.6)];
  return (
    <Canvas
      dpr={dpr}
      frameloop="always"
      camera={{ position: [0, 0, cfg.effects.threeD.cameraZ], fov: 42 }}
      gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={cfg.theme.lighting.ambient} color={palette.text} />
      <directionalLight position={[0, 4, 5]} intensity={1.25} color={palette.text} />
      <Field primary={primary} secondary={secondary} surface={surface} />
    </Canvas>
  );
}
