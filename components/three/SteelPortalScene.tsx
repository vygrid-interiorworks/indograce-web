'use client';
// components/three/SteelPortalScene.tsx
// Light-theme architectural 3D Steel Portal Frame:
// Deep Navy structural steel beams forged from red-hot (#E5232E) cooling to crisp metallic navy (#1C2E5E),
// over a slate-blue architectural grid floor, centered on the right 55% of the hero.

import { useRef, useState, useEffect, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';

type BeamSpec = {
  id: string;
  position: [number, number, number];
  rotation?: [number, number, number];
  args: [number, number, number];
  stageStart: number;
  stageEnd: number;
};

const COOL_STEEL = new THREE.Color('#1B2C5C');
const HOT_RED = new THREE.Color('#E5232E');
const HOT_EMISSIVE = new THREE.Color('#E5232E');
const ZERO_EMISSIVE = new THREE.Color('#0B1536');

function ForgedBeam({
  position,
  rotation = [0, 0, 0],
  args,
  stageStart,
  stageEnd,
  progressRef,
}: BeamSpec & { progressRef: React.MutableRefObject<number> }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(() => {
    const p = progressRef.current;
    const raw = (p - stageStart) / Math.max(0.001, stageEnd - stageStart);
    const local = THREE.MathUtils.clamp(raw, 0, 1);
    const eased = 1 - Math.pow(1 - local, 3);

    if (meshRef.current) {
      meshRef.current.visible = local > 0.005;
      meshRef.current.scale.set(
        Math.max(0.01, eased),
        Math.max(0.01, eased),
        Math.max(0.01, eased)
      );
    }

    if (matRef.current) {
      const coolPhase = THREE.MathUtils.clamp((p - stageStart) / 0.45, 0, 1);
      const heat = 1 - coolPhase;
      matRef.current.color.lerpColors(HOT_RED, COOL_STEEL, coolPhase);
      matRef.current.emissive.lerpColors(HOT_EMISSIVE, ZERO_EMISSIVE, coolPhase);
      matRef.current.emissiveIntensity = 0.05 + heat * 1.4;
    }
  });

  return (
    <mesh ref={meshRef} position={position} rotation={rotation}>
      <boxGeometry args={args} />
      <meshStandardMaterial
        ref={matRef}
        color="#1B2C5C"
        metalness={0.68}
        roughness={0.32}
        emissive="#E5232E"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

function BoltNode({
  position,
  stageStart,
  progressRef,
}: {
  position: [number, number, number];
  stageStart: number;
  progressRef: React.MutableRefObject<number>;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    const visible = progressRef.current >= stageStart;
    if (meshRef.current) {
      meshRef.current.visible = visible;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.11, 14, 14]} />
      <meshStandardMaterial
        color="#E5232E"
        emissive="#E5232E"
        emissiveIntensity={1.1}
        metalness={0.35}
        roughness={0.25}
      />
    </mesh>
  );
}

function PortalFrameAssembly({ mouseRef }: { mouseRef: React.MutableRefObject<{ x: number; y: number }> }) {
  const groupRef = useRef<THREE.Group>(null);
  const progressRef = useRef(0);

  const { beams, nodes } = useMemo(() => {
    const bayZs = [-2.6, 0, 2.6];
    const halfSpan = 2.9;
    const eaveY = 1.95;
    const ridgeY = 3.05;
    const dx = halfSpan;
    const dy = ridgeY - eaveY;
    const rafterLen = Math.hypot(dx, dy);
    const rafterAngle = Math.atan2(dy, dx);

    const beamList: BeamSpec[] = [];
    const nodeList: { id: string; position: [number, number, number]; stageStart: number }[] = [];

    bayZs.forEach((z, bayIdx) => {
      const colStart = bayIdx * 0.08;
      const colEnd = colStart + 0.2;
      const rafStart = 0.25 + bayIdx * 0.08;
      const rafEnd = rafStart + 0.22;

      beamList.push({
        id: `col-l-${bayIdx}`,
        position: [-halfSpan, eaveY / 2, z],
        args: [0.16, eaveY, 0.22],
        stageStart: colStart,
        stageEnd: colEnd,
      });
      beamList.push({
        id: `col-r-${bayIdx}`,
        position: [halfSpan, eaveY / 2, z],
        args: [0.16, eaveY, 0.22],
        stageStart: colStart,
        stageEnd: colEnd,
      });
      beamList.push({
        id: `base-l-${bayIdx}`,
        position: [-halfSpan, 0.04, z],
        args: [0.36, 0.08, 0.36],
        stageStart: colStart,
        stageEnd: colStart + 0.1,
      });
      beamList.push({
        id: `base-r-${bayIdx}`,
        position: [halfSpan, 0.04, z],
        args: [0.36, 0.08, 0.36],
        stageStart: colStart,
        stageEnd: colStart + 0.1,
      });
      beamList.push({
        id: `raf-l-${bayIdx}`,
        position: [-halfSpan / 2, eaveY + dy / 2, z],
        rotation: [0, 0, rafterAngle],
        args: [rafterLen, 0.15, 0.18],
        stageStart: rafStart,
        stageEnd: rafEnd,
      });
      beamList.push({
        id: `raf-r-${bayIdx}`,
        position: [halfSpan / 2, eaveY + dy / 2, z],
        rotation: [0, 0, -rafterAngle],
        args: [rafterLen, 0.15, 0.18],
        stageStart: rafStart,
        stageEnd: rafEnd,
      });

      nodeList.push(
        { id: `n-eave-l-${bayIdx}`, position: [-halfSpan, eaveY, z], stageStart: rafStart },
        { id: `n-eave-r-${bayIdx}`, position: [halfSpan, eaveY, z], stageStart: rafStart },
        { id: `n-apex-${bayIdx}`, position: [0, ridgeY, z], stageStart: rafEnd - 0.04 }
      );
    });

    const purlinXs = [-2.9, -1.9, -0.95, 0, 0.95, 1.9, 2.9];
    purlinXs.forEach((px, idx) => {
      const ratio = 1 - Math.abs(px) / halfSpan;
      const py = eaveY + dy * ratio + 0.08;
      beamList.push({
        id: `purlin-${idx}`,
        position: [px, py, 0],
        args: [0.06, 0.06, 5.4],
        stageStart: 0.56 + idx * 0.035,
        stageEnd: 0.72 + idx * 0.035,
      });
    });

    [0.7, 1.35].forEach((gy, idx) => {
      beamList.push({
        id: `girt-l-${idx}`,
        position: [-halfSpan - 0.07, gy, 0],
        args: [0.05, 0.06, 5.3],
        stageStart: 0.65 + idx * 0.06,
        stageEnd: 0.85 + idx * 0.06,
      });
      beamList.push({
        id: `girt-r-${idx}`,
        position: [halfSpan + 0.07, gy, 0],
        args: [0.05, 0.06, 5.3],
        stageStart: 0.65 + idx * 0.06,
        stageEnd: 0.85 + idx * 0.06,
      });
    });

    return { beams: beamList, nodes: nodeList };
  }, []);

  useFrame((state, delta) => {
    if (progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + delta * 0.36);
    }

    if (groupRef.current) {
      const targetRotY = -0.52 + mouseRef.current.x * 0.2 + Math.sin(state.clock.elapsedTime * 0.3) * 0.04;
      const targetRotX = 0.08 + mouseRef.current.y * 0.08;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, 0.05);
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, 0.05);
    }
  });

  return (
    <group ref={groupRef} position={[2.25, -1.35, 0]} rotation={[0.08, -0.52, 0]} scale={0.95}>
      <gridHelper args={[16, 20, '#8CA1CC', '#CBD6EC']} position={[0, 0, 0]} />

      {beams.map((beam) => (
        <ForgedBeam key={beam.id} {...beam} progressRef={progressRef} />
      ))}

      {nodes.map((node) => (
        <BoltNode
          key={node.id}
          position={node.position}
          stageStart={node.stageStart}
          progressRef={progressRef}
        />
      ))}
    </group>
  );
}

export function SteelPortalScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const [inView, setInView] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (webglFailed) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="absolute inset-0 z-0 pointer-events-none opacity-80"
    >
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 1.5]}
        camera={{ position: [0, 1.4, 8.2], fov: 44 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        onCreated={({ gl }) => {
          if (!gl.getContext()) setWebglFailed(true);
        }}
      >
        <ambientLight intensity={1.1} color="#FFFFFF" />
        <directionalLight position={[6, 8, 5]} intensity={1.6} color="#FFFFFF" />
        <pointLight position={[2.2, 2.5, 2]} intensity={1.8} color="#E5232E" distance={10} />
        <pointLight position={[-2, 1, -3]} intensity={0.9} color="#3D4F7A" distance={12} />

        <PortalFrameAssembly mouseRef={mouseRef} />

        <EffectComposer>
          <Bloom luminanceThreshold={0.75} mipmapBlur intensity={0.65} />
        </EffectComposer>
      </Canvas>
    </div>
  );
}
