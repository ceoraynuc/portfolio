'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Image } from '@react-three/drei';
import * as THREE from 'three';
import { projects } from '@/lib/data';
import { live, subscribe } from '@/lib/store';

type ImgMesh = THREE.Mesh & { material: THREE.Material & { opacity: number; color: THREE.Color } };

function Cards() {
  const refs = useRef<(ImgMesh | null)[]>([]);
  const cur = useRef(0);
  const { viewport } = useThree();
  const portrait = viewport.aspect < 1;

  useFrame((state, dt) => {
    cur.current = THREE.MathUtils.damp(cur.current, live.work, 6, dt);
    const f = cur.current;
    const t = state.clock.elapsedTime;
    const W = portrait ? Math.min(viewport.width * 0.84, 3.6) : Math.min(viewport.width * 0.46, 4.6);
    const H = W * 0.64;
    refs.current.forEach((m, i) => {
      if (!m) return;
      const o = i - f;
      const a = Math.abs(o);
      const baseX = portrait ? 0 : viewport.width * 0.16;
      const baseY = portrait ? viewport.height * 0.14 : 0.05;
      m.position.set(
        baseX + o * (portrait ? W * 0.95 : W * 0.78) + Math.sin(t * 0.6 + i) * 0.05,
        baseY - o * (portrait ? 0.1 : 0.32) + Math.cos(t * 0.5 + i * 2) * 0.06,
        -a * 3.2 - Math.min(a, 1) * 0.6,
      );
      m.rotation.set(Math.sin(t * 0.4 + i) * 0.03 + o * 0.05, -o * 0.42, o * 0.05);
      m.scale.set(W, H, 1);
      const op = THREE.MathUtils.clamp(1 - a * 0.42, 0, 1);
      m.material.opacity = op;
      const shade = THREE.MathUtils.clamp(1 - a * 0.35, 0.35, 1);
      m.material.color.setRGB(shade, shade, shade);
      m.visible = op > 0.01;
    });
  });

  return (
    <>
      {projects.map((p, i) => (
        <Image
          key={p.name}
          ref={(el: unknown) => { refs.current[i] = el as ImgMesh; }}
          url={p.img}
          radius={0.06}
          transparent
          toneMapped={false}
        />
      ))}
    </>
  );
}

export default function WorkCards() {
  const [on, setOn] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const f = () => {
      const near = ['process', 'work', 'gallery'].includes(live.scene);
      if (near) setMounted(true);
      setOn(live.scene === 'work');
    };
    f();
    return subscribe(f);
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle('has-gl-work', mounted);
  }, [mounted]);
  if (!mounted) return null;
  return (
    <Canvas
      className="work__canvas"
      frameloop={on ? 'always' : 'never'}
      resize={{ offsetSize: true }}
      dpr={[1, 1.75]}
      camera={{ position: [0, 0, 7], fov: 38 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      onCreated={() => document.documentElement.classList.add('gl-ok')}
    >
      <Suspense fallback={null}>
        <Cards />
      </Suspense>
    </Canvas>
  );
}
