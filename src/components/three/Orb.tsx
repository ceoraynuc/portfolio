'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { live, subscribe } from '@/lib/store';

const COLORS = ['#2B3BFF', '#2B3BFF', '#0A0A0A', '#FF5A1F', '#7C8BFF'];

function Particles({ count, pour }: { count: number; pour: boolean }) {
  const points = useRef<THREE.Points>(null);
  const { viewport, camera } = useThree();
  const data = useMemo(() => {
    const home = new Float32Array(count * 3);
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const c = new THREE.Color();
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      // Two shells + an orbit ring: reads as an orb with structure.
      let x: number, y: number, z: number;
      if (i % 7 === 0) {
        const a = (i / count) * Math.PI * 2 * 7;
        const rr = 2.15 + Math.sin(i) * 0.04;
        x = Math.cos(a) * rr; y = Math.sin(a) * rr * 0.28; z = Math.sin(a) * rr * 0.5;
      } else {
        const t = 1 - (i / (count - 1)) * 2;
        const rad = Math.sqrt(1 - t * t);
        const th = golden * i;
        const R = i % 3 === 0 ? 1.15 : 1.6;
        x = Math.cos(th) * rad * R; y = t * R; z = Math.sin(th) * rad * R;
      }
      home.set([x, y, z], i * 3);
      // Start scattered so it "pours" into shape.
      if (pour) pos.set([x * 2.2 + (Math.random() - 0.5) * 1.5, y * 2.2 + 1.5 + Math.random(), z * 2.2], i * 3);
      else pos.set([x, y, z], i * 3);
      c.set(COLORS[i % COLORS.length]);
      col.set([c.r, c.g, c.b], i * 3);
    }
    return { home, pos, vel, col };
  }, [count, pour]);

  const pointer = useRef({ x: 0, y: 0, px: 0, py: 0, active: false });
  const tmp = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, dt) => {
    const p = points.current;
    if (!p) return;
    const steps = Math.min(4, Math.max(1, Math.ceil(dt / (1 / 60))));
    const d = Math.min(dt, 1 / 15) / steps;
    const { home, pos, vel } = data;
    // pointer in world units on z=0 plane
    const ptr = pointer.current;
    const wx = (state.pointer.x * viewport.width) / 2;
    const wy = (state.pointer.y * viewport.height) / 2;
    const mvx = (wx - ptr.px) / Math.max(dt, 1e-3);
    const mvy = (wy - ptr.py) / Math.max(dt, 1e-3);
    const speed = Math.min(Math.hypot(mvx, mvy), 30);
    ptr.px = wx; ptr.py = wy;
    const rot = state.clock.elapsedTime * 0.15;
    const cr = Math.cos(rot), sr = Math.sin(rot);
    for (let s = 0; s < steps; s++)
    for (let i = 0; i < pos.length; i += 3) {
      const hx = home[i] * cr - home[i + 2] * sr;
      const hz = home[i] * sr + home[i + 2] * cr;
      const hy = home[i + 1];
      let ax = (hx - pos[i]) * 2.2;
      let ay = (hy - pos[i + 1]) * 2.2;
      let az = (hz - pos[i + 2]) * 2.2;
      if (speed > 0.4) {
        const dx = pos[i] - wx, dy = pos[i + 1] - wy;
        const dist2 = dx * dx + dy * dy;
        if (dist2 < 1.4) {
          const f = (1 - dist2 / 1.4) * speed * 1.6;
          // swirl (tangential) + drag along the pointer motion
          ax += -dy * f * 2 + mvx * 0.06 * f;
          ay += dx * f * 2 + mvy * 0.06 * f;
          az += (Math.random() - 0.5) * f;
        }
      }
      vel[i] = (vel[i] + ax * d) * 0.94;
      vel[i + 1] = (vel[i + 1] + ay * d) * 0.94;
      vel[i + 2] = (vel[i + 2] + az * d) * 0.94;
      pos[i] += vel[i] * d * 4;
      pos[i + 1] += vel[i + 1] * d * 4;
      pos[i + 2] += vel[i + 2] * d * 4;
    }
    (p.geometry.attributes.position as THREE.BufferAttribute).needsUpdate = true;
    tmp.set(state.pointer.x * 0.4, state.pointer.y * 0.3, 7);
    camera.position.lerp(tmp, 0.04);
    camera.lookAt(0, 0, 0);
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[data.pos, 3]} />
        <bufferAttribute attach="attributes-color" args={[data.col, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.06} vertexColors sizeAttenuation transparent opacity={0.95} depthWrite={false} />
    </points>
  );
}

export default function Orb({ pour = false }: { pour?: boolean }) {
  const [on, setOn] = useState(false);
  const [small, setSmall] = useState(false);
  useEffect(() => {
    setSmall(window.matchMedia('(max-width: 760px)').matches);
    const f = () => setOn(live.scene === 'intro' || document.documentElement.classList.contains('calm'));
    f();
    return subscribe(f);
  }, []);
  return (
    <Canvas
      className="orb__canvas"
      frameloop={on ? 'always' : 'never'}
      resize={{ offsetSize: true }}
      dpr={[1, small ? 1.5 : 2]}
      camera={{ position: [0, 0, 7], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      eventPrefix="client"
    >
      <Particles count={small ? 1800 : 3600} pour={pour} />
    </Canvas>
  );
}
