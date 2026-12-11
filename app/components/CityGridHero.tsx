"use client";

import * as React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Edges, Float } from "@react-three/drei";
import { motion, useReducedMotion } from "motion/react";
import { BadgeCheck, FileLock2, Vote } from "lucide-react";
import * as THREE from "three";

type ContextBlock = {
  x: number;
  z: number;
  h: number;
  w: number;
  d: number;
  renovating?: boolean;
};

// Surrounding urban blocks (lower older housing structures framing the new redeveloped society)
const CONTEXT_BLOCKS: ContextBlock[] = [
  { x: -3.2, z: -2.4, h: 1.15, w: 1.15, d: 1.05 },
  { x: -1.7, z: -2.6, h: 1.45, w: 1.05, d: 1.05 },
  { x: 1.85, z: -2.5, h: 1.35, w: 1.1, d: 1.05 },
  { x: 3.3, z: -2.1, h: 1.05, w: 1.1, d: 1.0 },

  { x: -3.3, z: -0.7, h: 1.55, w: 1.05, d: 1.15 },
  { x: -2.0, z: -0.9, h: 1.2, w: 0.95, d: 0.95, renovating: true },
  { x: 2.2, z: -0.7, h: 1.75, w: 1.05, d: 1.1, renovating: true },
  { x: 3.5, z: -0.4, h: 1.15, w: 1.0, d: 1.0 },

  { x: -3.1, z: 1.0, h: 1.25, w: 1.1, d: 1.0 },
  { x: -1.8, z: 1.25, h: 1.5, w: 1.05, d: 1.05 },
  { x: 2.1, z: 1.1, h: 1.3, w: 1.1, d: 1.0 },
  { x: 3.3, z: 1.25, h: 0.95, w: 0.95, d: 0.95 },

  { x: -2.3, z: 2.6, h: 1.05, w: 1.05, d: 0.95 },
  { x: -0.6, z: 2.7, h: 1.2, w: 1.1, d: 0.9 },
  { x: 1.1, z: 2.65, h: 1.1, w: 1.0, d: 0.95 },
];

const HERO_FLOORS = [0.65, 1.18, 1.71, 2.24, 2.77, 3.3, 3.83];

function CastlewiseCampusScene() {
  const campusRef = React.useRef<THREE.Group>(null);
  const scanRingRef = React.useRef<THREE.Mesh>(null);
  const crownRef = React.useRef<THREE.Group>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (campusRef.current) {
      const targetY = -0.46 + state.pointer.x * 0.14 + Math.sin(t * 0.25) * 0.04;
      const targetX = 0.08 - state.pointer.y * 0.06;
      campusRef.current.rotation.y = THREE.MathUtils.lerp(
        campusRef.current.rotation.y,
        targetY,
        Math.min(delta * 3, 1),
      );
      campusRef.current.rotation.x = THREE.MathUtils.lerp(
        campusRef.current.rotation.x,
        targetX,
        Math.min(delta * 3, 1),
      );
    }

    // Animated compliance scan ring gliding vertically along the redeveloped tower
    if (scanRingRef.current) {
      const sweep = (Math.sin(t * 1.15) + 1) * 0.5;
      scanRingRef.current.position.y = 0.65 + sweep * 3.5;
    }

    if (crownRef.current) {
      crownRef.current.position.y = 4.35 + Math.sin(t * 1.6) * 0.06;
    }
  });

  return (
    <group ref={campusRef} position={[0, -1.6, 0]} rotation={[0.08, -0.46, 0]}>
      {/* Architectural Site Base Grid */}
      <gridHelper args={[14, 22, "#D9D6CD", "#EAE7DF"]} position={[0, 0.01, 0]} />

      {/* Central Redevelopment Plot Podium (Castlewise Highlighted Parcel) */}
      <mesh position={[0, 0.16, 0]}>
        <boxGeometry args={[2.95, 0.32, 2.55]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.5} />
        <Edges threshold={15} color="#1692C4" />
      </mesh>

      {/* Landscaped Podium Accent Strip */}
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[2.65, 0.04, 2.25]} />
        <meshStandardMaterial color="#E6F4FA" roughness={0.6} />
      </mesh>

      {/* Main Redeveloped High-Rise Tower (Wing A — Glass & Architectural Slabs) */}
      <group position={[-0.42, 0, -0.1]}>
        {/* Structural Glass Core */}
        <mesh position={[0, 2.25, 0]}>
          <boxGeometry args={[1.18, 3.85, 1.18]} />
          <meshStandardMaterial
            color="#A8DCF2"
            roughness={0.22}
            metalness={0.12}
            transparent
            opacity={0.86}
          />
          <Edges threshold={15} color="#1692C4" />
        </mesh>

        {/* Crisp Cantilevered White Floor Slabs */}
        {HERO_FLOORS.map((y, idx) => (
          <mesh key={idx} position={[0, y, 0]}>
            <boxGeometry args={[1.34, 0.09, 1.34]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.35} />
            <Edges threshold={15} color="#B8D8E8" />
          </mesh>
        ))}

        {/* Architectural Crown / Sky Deck */}
        <group ref={crownRef} position={[0, 4.35, 0]}>
          <mesh>
            <boxGeometry args={[1.05, 0.16, 1.05]} />
            <meshStandardMaterial color="#14224A" roughness={0.35} />
            <Edges threshold={15} color="#38BDF8" />
          </mesh>
        </group>

        {/* Animated Luminous Scan Ring */}
        <mesh ref={scanRingRef} position={[0, 2.0, 0]}>
          <boxGeometry args={[1.48, 0.045, 1.48]} />
          <meshBasicMaterial color="#1692C4" transparent opacity={0.85} />
        </mesh>
      </group>

      {/* Secondary Redeveloped Wing (Wing B) */}
      <Float speed={1.2} rotationIntensity={0} floatIntensity={0.08}>
        <group position={[0.78, 0, 0.25]}>
          <mesh position={[0, 1.65, 0]}>
            <boxGeometry args={[0.96, 2.65, 0.96]} />
            <meshStandardMaterial
              color="#CBE9F6"
              roughness={0.3}
              metalness={0.08}
              transparent
              opacity={0.9}
            />
            <Edges threshold={15} color="#1692C4" />
          </mesh>
          {[0.65, 1.2, 1.75, 2.3, 2.85].map((y, idx) => (
            <mesh key={idx} position={[0, y, 0]}>
              <boxGeometry args={[1.08, 0.08, 1.08]} />
              <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
              <Edges threshold={15} color="#C3DDE9" />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Surrounding Neighborhood Low-Rise Context Buildings */}
      {CONTEXT_BLOCKS.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]}>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial
            color={b.renovating ? "#DCECF4" : "#E8E6DF"}
            roughness={0.85}
          />
          <Edges
            threshold={15}
            color={b.renovating ? "#6CBCE0" : "#CBC8BE"}
          />
        </mesh>
      ))}
    </group>
  );
}

export function CityGridHero() {
  const [mounted, setMounted] = React.useState(false);
  const reduceMotion = useReducedMotion();

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="cw-hero-3d-frame" aria-label="Interactive 3D redevelopment campus model">
      <div className="cw-hero-3d-canvas">
        {mounted ? (
          <Canvas
            dpr={[1, 2]}
            camera={{ position: [6.4, 6.0, 8.0], fov: 33 }}
            gl={{ antialias: true, alpha: true }}
          >
            <ambientLight intensity={1.1} />
            <directionalLight position={[7, 12, 6]} intensity={1.15} color="#ffffff" />
            <directionalLight position={[-6, 6, -5]} intensity={0.5} color="#d6eef8" />
            <CastlewiseCampusScene />
          </Canvas>
        ) : null}
        <div className="cw-hero-3d-fade" aria-hidden="true" />
      </div>

      {/* Floating Portal Context Badges (connecting 3D redevelopment to the Castlewise Portal) */}
      <motion.div
        className="cw-hero-hud cw-hero-hud--top"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.15, ease: [0.23, 1, 0.32, 1] }}
      >
        <span className="cw-hero-hud-icon" aria-hidden="true">
          <BadgeCheck size={15} />
        </span>
        <div>
          <strong>Digital Tender Room</strong>
          <span>RERA-verified bids live</span>
        </div>
      </motion.div>

      <motion.div
        className="cw-hero-hud cw-hero-hud--bottom-left"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.28, ease: [0.23, 1, 0.32, 1] }}
      >
        <span className="cw-hero-hud-icon cw-hero-hud-icon--emerald" aria-hidden="true">
          <Vote size={15} />
        </span>
        <div>
          <strong>OTP E-Voting Active</strong>
          <span>Member consent verified</span>
        </div>
      </motion.div>

      <motion.div
        className="cw-hero-hud cw-hero-hud--bottom-right"
        initial={reduceMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4, ease: [0.23, 1, 0.32, 1] }}
      >
        <span className="cw-hero-hud-icon" aria-hidden="true">
          <FileLock2 size={15} />
        </span>
        <div>
          <strong>GR-2026 Document Vault</strong>
          <span>Maker-checker signed</span>
        </div>
      </motion.div>
    </div>
  );
}
