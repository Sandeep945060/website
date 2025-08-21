// src/components/Globe.jsx
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { Html, OrbitControls, Stars } from "@react-three/drei";
import { useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { TextureLoader } from "three";

// lat/long → 3D position on sphere
function latLongToVector3(lat, lon, radius) {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return [
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}

function Earth({ onMarkerHover }) {
  const earthRef = useRef();
  const cloudsRef = useRef();

  // ✅ Textures load with correct variable names
  const [dayMap, normalMap, specularMap, cloudsMap, nightMap] = useLoader(TextureLoader, [
    "/textures/earth_day.jpg",
    "/textures/earth_normal.jpg",
    "/textures/earth_specular.jpg",
    "/textures/earth_clouds.jpg",
    "/textures/earth_night.jpg",
  ]);

  // Slow auto-rotation
  useFrame((_, delta) => {
    if (earthRef.current) earthRef.current.rotation.y += delta * 0.08;
    if (cloudsRef.current) cloudsRef.current.rotation.y += delta * 0.02;
  });

  const radius = 1.8;

  // Chandigarh approx: 30.7333° N, 76.7794° E
  const chandigarhPos = useMemo(
    () => latLongToVector3(30.7333, 76.7794, radius + 0.02),
    []
  );

  return (
    <group>
      {/* 🌍 Earth */}
      <mesh ref={earthRef} castShadow receiveShadow>
        <sphereGeometry args={[radius, 64, 64]} />
        <meshPhongMaterial
          map={dayMap}            // ✅ fixed (was colorMap)
          normalMap={normalMap}
          specularMap={specularMap}
          shininess={10}
        />
      </mesh>

      {/* ☁ Clouds */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[radius + 0.02, 64, 64]} />
        <meshPhongMaterial
          map={cloudsMap}
          transparent
          opacity={0.25}
          depthWrite={false}
        />
      </mesh>

      {/* Atmosphere glow */}
      <mesh>
        <sphereGeometry args={[radius + 0.08, 64, 64]} />
        <meshBasicMaterial
          color="#3ab4ff"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>

      {/* 📍 Marker for Chandigarh */}
      <group position={chandigarhPos}>
        {/* Pin stem */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.01, 0.01, 0.18, 16]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={0.7}
          />
        </mesh>
        {/* Pin head */}
        <mesh position={[0, 0.12, 0]}>
          <sphereGeometry args={[0.04, 16, 16]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#22d3ee"
            emissiveIntensity={1}
          />
        </mesh>

        {/* Popout card */}
        <Html
          distanceFactor={2.2}
          position={[0.22, 0.22, 0]}
          transform
          sprite
          onPointerOver={onMarkerHover}
        >
          <div className="group relative">
            {/* tether line */}
            <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-6 h-0.5 bg-cyan-300/70"></div>

            <div className="rounded-xl border border-white/10 bg-black/60 backdrop-blur-md shadow-xl shadow-cyan-500/20 overflow-hidden w-64">
              <div className="p-3">
                <div className="text-xs text-cyan-300 tracking-wider">Office</div>
                <div className="text-white font-semibold">
                  CodeMechanism – Chandigarh
                </div>
                <div className="text-gray-300 text-sm">+91 98765 43210</div>
              </div>
              {/* mini-map */}
              <div className="relative h-36">
                <iframe
                  title="Chandigarh Map"
                  className="absolute inset-0 w-full h-full"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3430.6023605070255!2d76.77941771513237!3d30.73331508163867!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390fed1d6c1f7f87%3A0x48f72a5d8c741c2a!2sChandigarh!5e0!3m2!1sen!2sin!4v1683900000000!5m2!1sen!2sin"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </Html>
      </group>
    </group>
  );
}

export default function Globe() {
  const [hovering, setHovering] = useState(false);

  return (
    <div className="relative w-full h-[420px] rounded-2xl overflow-hidden">
      {/* Neon ring */}
      <div
        className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-sky-500 via-purple-500 to-pink-500 blur-lg transition-opacity ${
          hovering ? "opacity-90" : "opacity-60"
        }`}
      />
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        shadows
        className="relative rounded-2xl"
      >
        {/* lights */}
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 3, 5]} intensity={1.2} castShadow />
        <pointLight position={[-4, -2, -3]} intensity={0.4} />

        {/* stars */}
        <Stars radius={100} depth={50} count={4000} factor={3} fade />

        <Earth onMarkerHover={() => setHovering(true)} />

        {/* controls */}
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          minPolarAngle={Math.PI / 3.5}
          maxPolarAngle={Math.PI / 2 + 0.4}
          rotateSpeed={0.6}
        />
      </Canvas>
    </div>
  );
}
