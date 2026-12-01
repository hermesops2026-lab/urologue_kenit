import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, Lightformer, OrbitControls, Sparkles } from '@react-three/drei';

interface Hero3DCanvasProps {
  isSoftwareGl?: boolean;
}

const HeroSculpture: React.FC<{ isSoftwareGl: boolean }> = ({ isSoftwareGl }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const laserPulseRef = useRef<THREE.MeshBasicMaterial>(null);

  const { kidneyGeo, leftUreterGeo, rightUreterGeo } = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.72);
    shape.bezierCurveTo(0.62, 0.85, 0.94, 0.36, 0.84, -0.18);
    shape.bezierCurveTo(0.75, -0.7, 0.32, -0.9, -0.06, -0.66);
    shape.bezierCurveTo(-0.24, -0.52, -0.2, -0.22, -0.08, -0.04);
    shape.bezierCurveTo(-0.2, 0.16, -0.26, 0.56, 0, 0.72);

    const kGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.28,
      bevelEnabled: true,
      bevelThickness: 0.14,
      bevelSize: 0.12,
      bevelSegments: 5,
      curveSegments: 24,
    });
    kGeo.center();

    const rCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.98, 0.48, 0.04),
      new THREE.Vector3(-0.62, -0.05, 0.14),
      new THREE.Vector3(-0.26, -0.68, 0.05),
      new THREE.Vector3(0, -1.02, 0),
    ]);
    const lCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.98, 0.48, 0.04),
      new THREE.Vector3(0.62, -0.05, 0.14),
      new THREE.Vector3(0.26, -0.68, 0.05),
      new THREE.Vector3(0, -1.02, 0),
    ]);

    return {
      kidneyGeo: kGeo,
      rightUreterGeo: new THREE.TubeGeometry(rCurve, 32, 0.052, 12, false),
      leftUreterGeo: new THREE.TubeGeometry(lCurve, 32, 0.052, 12, false),
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.35) * 0.22;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z += delta * 0.32;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z -= delta * 0.22;
    }
    if (laserPulseRef.current) {
      laserPulseRef.current.opacity = 0.55 + Math.sin(t * 7.5) * 0.35;
    }
  });

  return (
    <>
      <color attach="background" args={['#07182D']} />
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#F4F8FC"
          position={[4, 4, 5]}
          scale={[5, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#20C7E8"
          position={[-4, -1, 3]}
          scale={[5, 3, 1]}
          target={[0, 0, 0]}
        />
      </Environment>

      <hemisphereLight args={['#B9C8D8', '#07182D', 1.1]} />
      <directionalLight position={[3, 5, 5]} intensity={2.1} color="#F4F8FC" />
      <directionalLight position={[-4, -2, -3]} intensity={1.6} color="#20C7E8" />

      <Sparkles
        count={42}
        scale={[6, 5, 4]}
        size={1.8}
        speed={0.3}
        opacity={0.42}
        color="#20C7E8"
      />

      <Float speed={1.6} rotationIntensity={0.18} floatIntensity={0.32}>
        <group ref={groupRef} position={[0, 0.1, 0]}>
          {/* Chrome/Biological-Glass Bilateral Renal Sculptures */}
          {([-1, 1] as const).map((side) => (
            <group
              key={side}
              position={[side * 1.18, 0.45, 0]}
              rotation={[0, side * -0.15, side * -0.22]}
            >
              <mesh geometry={kidneyGeo} scale={[side * 0.92, 0.92, 0.92]}>
                <meshPhysicalMaterial
                  color="#B9C8D8"
                  roughness={0.16}
                  metalness={0.78}
                  clearcoat={0.95}
                  clearcoatRoughness={0.1}
                />
              </mesh>
            </group>
          ))}

          {/* Electric Cyan Laser Ureters */}
          <mesh geometry={rightUreterGeo}>
            <meshPhysicalMaterial
              color="#20C7E8"
              emissive="#1266B3"
              emissiveIntensity={0.7}
              roughness={0.18}
              metalness={0.25}
              clearcoat={0.8}
            />
          </mesh>
          <mesh geometry={leftUreterGeo}>
            <meshPhysicalMaterial
              color="#20C7E8"
              emissive="#1266B3"
              emissiveIntensity={0.7}
              roughness={0.18}
              metalness={0.25}
              clearcoat={0.8}
            />
          </mesh>

          {/* Central Translucent Vesical Core */}
          <mesh position={[0, -0.92, 0.05]}>
            <sphereGeometry args={[0.34, 28, 24]} />
            <meshPhysicalMaterial
              color="#6CE1FF"
              emissive="#1266B3"
              emissiveIntensity={0.45}
              roughness={0.14}
              metalness={0.2}
              clearcoat={1}
              transparent
              opacity={0.88}
            />
          </mesh>

          {/* Sweeping Orbital Cyan Laser Arcs */}
          <mesh ref={ring1Ref} rotation={[0.42, 0.18, 0]}>
            <torusGeometry args={[1.95, 0.018, 12, 96, Math.PI * 1.45]} />
            <meshBasicMaterial ref={laserPulseRef} color="#20C7E8" transparent opacity={0.85} />
          </mesh>
          <mesh ref={ring2Ref} rotation={[-0.35, -0.22, 1.2]}>
            <torusGeometry args={[2.25, 0.01, 10, 96, Math.PI * 1.1]} />
            <meshBasicMaterial color="#1266B3" transparent opacity={0.55} />
          </mesh>
        </group>
      </Float>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        enableDamping={!isSoftwareGl}
        dampingFactor={0.05}
        minPolarAngle={Math.PI * 0.35}
        maxPolarAngle={Math.PI * 0.65}
      />
    </>
  );
};

export const Hero3DCanvas: React.FC<Hero3DCanvasProps> = ({ isSoftwareGl = false }) => {
  return (
    <div dir="ltr" className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas
        dpr={isSoftwareGl ? 1 : [1, 1.75]}
        camera={{ position: [0, 0, 5.4], fov: 40, near: 0.1, far: 50 }}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
      >
        <HeroSculpture isSoftwareGl={isSoftwareGl} />
      </Canvas>
    </div>
  );
};
