import React, { useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Html, Lightformer, OrbitControls, Sparkles } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import { Language } from '../types';

export type OrganId = 'reins' | 'ureteres' | 'calcul' | 'vessie' | 'prostate' | 'laser';
export type AtlasViewMode = 'standard' | 'laser' | 'holep' | 'xray';

interface AtlasCanvasProps {
  selectedOrgan: OrganId;
  onSelectOrgan: (id: OrganId) => void;
  explodedAmount: number;
  laserActive: boolean;
  showHotspots: boolean;
  autoRotate: boolean;
  viewMode: AtlasViewMode;
  cameraGoal: { pos: [number, number, number]; target: [number, number, number]; nonce: number };
  language: Language;
  isSoftwareGl: boolean;
}

const HotspotTag: React.FC<{
  position: [number, number, number];
  label: string;
  metric: string;
  active: boolean;
  onClick: () => void;
  visible: boolean;
}> = ({ position, label, metric, active, onClick, visible }) => {
  if (!visible) return null;
  return (
    <Html position={position} center distanceFactor={8.5} zIndexRange={[20, 0]}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        className={`group flex items-center gap-2 px-2.5 py-1 rounded-lg border text-[11px] font-display-face whitespace-nowrap transition-all cursor-pointer shadow-lg ${
          active
            ? 'bg-[#20C7E8] text-[#031429] border-[#adecff] font-bold scale-105'
            : 'bg-[#07182D]/95 text-[#d4e3ff] border-[#20C7E8]/45 hover:border-[#6ce1ff] hover:text-[#6ce1ff]'
        }`}
      >
        <span
          className={`h-2 w-2 rounded-full shrink-0 ${
            active ? 'bg-[#031429]' : 'bg-[#20C7E8]'
          }`}
        />
        <span>{label}</span>
        <span
          className={`text-[10px] font-mono ${
            active ? 'text-[#003640]' : 'text-[#6ce1ff]'
          }`}
        >
          {metric}
        </span>
      </button>
    </Html>
  );
};

const UrinaryAnatomyScene: React.FC<
  Omit<AtlasCanvasProps, 'isSoftwareGl'> & { isSoftwareGl: boolean }
> = ({
  selectedOrgan,
  onSelectOrgan,
  explodedAmount,
  laserActive,
  showHotspots,
  autoRotate,
  viewMode,
  cameraGoal,
  language,
  isSoftwareGl,
}) => {
  const isAr = language === 'ar';
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const lastNonceRef = useRef<number>(cameraGoal.nonce);
  const transitioningRef = useRef<boolean>(false);
  const targetPosVec = useMemo(() => new THREE.Vector3(...cameraGoal.pos), [cameraGoal]);
  const targetLookVec = useMemo(() => new THREE.Vector3(...cameraGoal.target), [cameraGoal]);

  const rightKidneyRef = useRef<THREE.Group>(null);
  const leftKidneyRef = useRef<THREE.Group>(null);
  const kidneysGroupRef = useRef<THREE.Group>(null);
  const bladderGroupRef = useRef<THREE.Group>(null);
  const prostateGroupRef = useRef<THREE.Group>(null);
  const stoneGroupRef = useRef<THREE.Group>(null);
  const calycealStoneRef = useRef<THREE.Mesh>(null);
  const laserPulseMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const laserHaloMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const laserTipRef = useRef<THREE.Mesh>(null);

  if (lastNonceRef.current !== cameraGoal.nonce) {
    lastNonceRef.current = cameraGoal.nonce;
    transitioningRef.current = true;
  }

  const isXray = viewMode === 'xray';
  const isLaserFocus = viewMode === 'laser';
  const isHolepFocus = viewMode === 'holep';

  const kidneyOpacity = isXray ? 0.35 : isLaserFocus || isHolepFocus ? 0.42 : 0.84;
  const bladderOpacity = isXray ? 0.28 : isHolepFocus ? 0.38 : 0.62;
  const prostateOpacity = isXray ? 0.42 : isLaserFocus ? 0.45 : 0.92;

  const {
    kidneyLobeGeo,
    rightUreterGeo,
    leftUreterGeo,
    bladderGeo,
    laserCoreGeo,
    laserHaloGeo,
  } = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0.65);
    shape.bezierCurveTo(0.55, 0.78, 0.85, 0.35, 0.78, -0.15);
    shape.bezierCurveTo(0.72, -0.62, 0.3, -0.82, -0.05, -0.62);
    shape.bezierCurveTo(-0.22, -0.5, -0.18, -0.2, -0.08, -0.05);
    shape.bezierCurveTo(-0.18, 0.15, -0.24, 0.52, 0, 0.65);

    const kGeo = new THREE.ExtrudeGeometry(shape, {
      depth: 0.34,
      bevelEnabled: true,
      bevelThickness: 0.16,
      bevelSize: 0.14,
      bevelSegments: 5,
      curveSegments: 24,
    });
    kGeo.center();

    const rCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-1.15, 1.42, 0),
      new THREE.Vector3(-0.98, 0.72, 0.08),
      new THREE.Vector3(-0.78, -0.1, 0.12),
      new THREE.Vector3(-0.46, -0.88, -0.05),
    ]);
    const lCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(1.15, 1.42, 0),
      new THREE.Vector3(0.98, 0.72, 0.08),
      new THREE.Vector3(0.78, -0.1, 0.12),
      new THREE.Vector3(0.46, -0.88, -0.05),
    ]);

    const bladderPoints = [
      new THREE.Vector2(0.01, -0.68),
      new THREE.Vector2(0.32, -0.62),
      new THREE.Vector2(0.76, -0.35),
      new THREE.Vector2(0.92, 0.08),
      new THREE.Vector2(0.78, 0.52),
      new THREE.Vector2(0.36, 0.74),
      new THREE.Vector2(0.01, 0.78),
    ];

    const lasCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, -2.75, 0.02),
      new THREE.Vector3(0, -1.85, 0.02),
      new THREE.Vector3(0.08, -1.25, 0.04),
      new THREE.Vector3(0.45, -0.82, 0.02),
      new THREE.Vector3(0.78, -0.1, 0.12),
      new THREE.Vector3(0.87, 0.25, 0.12),
    ]);

    return {
      kidneyLobeGeo: kGeo,
      rightUreterGeo: new THREE.TubeGeometry(rCurve, 36, 0.055, 12, false),
      leftUreterGeo: new THREE.TubeGeometry(lCurve, 36, 0.055, 12, false),
      bladderGeo: new THREE.LatheGeometry(bladderPoints, 32),
      laserCoreGeo: new THREE.TubeGeometry(lasCurve, 48, 0.018, 10, false),
      laserHaloGeo: new THREE.TubeGeometry(lasCurve, 48, 0.048, 10, false),
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(0.05, delta);
    const t = state.clock.getElapsedTime();

    if (rightKidneyRef.current) {
      rightKidneyRef.current.position.x = THREE.MathUtils.damp(
        rightKidneyRef.current.position.x,
        -1.45 - explodedAmount * 0.7,
        7,
        dt
      );
    }
    if (leftKidneyRef.current) {
      leftKidneyRef.current.position.x = THREE.MathUtils.damp(
        leftKidneyRef.current.position.x,
        1.45 + explodedAmount * 0.7,
        7,
        dt
      );
    }
    if (kidneysGroupRef.current) {
      kidneysGroupRef.current.position.y = THREE.MathUtils.damp(
        kidneysGroupRef.current.position.y,
        explodedAmount * 0.45,
        7,
        dt
      );
    }
    if (bladderGroupRef.current) {
      bladderGroupRef.current.position.y = THREE.MathUtils.damp(
        bladderGroupRef.current.position.y,
        -1.15 - explodedAmount * 0.35,
        7,
        dt
      );
    }
    if (prostateGroupRef.current) {
      prostateGroupRef.current.position.y = THREE.MathUtils.damp(
        prostateGroupRef.current.position.y,
        -2.08 - explodedAmount * 0.85,
        7,
        dt
      );
    }
    if (stoneGroupRef.current) {
      stoneGroupRef.current.position.z = THREE.MathUtils.damp(
        stoneGroupRef.current.position.z,
        0.12 + explodedAmount * 0.65,
        7,
        dt
      );
    }

    if (calycealStoneRef.current) {
      calycealStoneRef.current.rotation.y = t * 0.6;
      calycealStoneRef.current.position.y = -0.1 + Math.sin(t * 1.8) * 0.03;
    }

    const pulse = 0.55 + 0.45 * Math.sin(t * 14);
    const beamVisible = laserActive || isLaserFocus;
    if (laserPulseMatRef.current) {
      laserPulseMatRef.current.opacity = beamVisible ? 0.76 + pulse * 0.24 : 0;
    }
    if (laserHaloMatRef.current) {
      laserHaloMatRef.current.opacity = beamVisible
        ? (isLaserFocus ? 0.34 : 0.16) + pulse * 0.24
        : 0;
    }
    if (laserTipRef.current) {
      const s = 0.85 + pulse * 0.5;
      laserTipRef.current.scale.set(s, s, s);
      laserTipRef.current.visible = beamVisible;
    }

    if (transitioningRef.current && controlsRef.current) {
      state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetPosVec.x, 6, dt);
      state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetPosVec.y, 6, dt);
      state.camera.position.z = THREE.MathUtils.damp(state.camera.position.z, targetPosVec.z, 6, dt);
      controlsRef.current.target.x = THREE.MathUtils.damp(
        controlsRef.current.target.x,
        targetLookVec.x,
        6,
        dt
      );
      controlsRef.current.target.y = THREE.MathUtils.damp(
        controlsRef.current.target.y,
        targetLookVec.y,
        6,
        dt
      );
      controlsRef.current.target.z = THREE.MathUtils.damp(
        controlsRef.current.target.z,
        targetLookVec.z,
        6,
        dt
      );
      controlsRef.current.update();

      if (
        state.camera.position.distanceTo(targetPosVec) < 0.04 &&
        controlsRef.current.target.distanceTo(targetLookVec) < 0.04
      ) {
        transitioningRef.current = false;
      }
    }
  });

  return (
    <>
      <color attach="background" args={[isXray ? '#020d1c' : '#031429']} />
      <fogExp2 attach="fog" args={[isXray ? '#020d1c' : '#031429', 0.042]} />

      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color="#d4e3ff"
          position={[4, 5, 4]}
          scale={[6, 4, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.8}
          color="#20c7e8"
          position={[-5, 2, -3]}
          scale={[5, 3, 1]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="ring"
          intensity={1.2}
          color="#a4c9ff"
          position={[0, 6, 0]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[6, 6, 1]}
        />
      </Environment>

      <hemisphereLight args={['#a4c9ff', '#07182d', 0.95]} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={1.9}
        color="#fff4e8"
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-4, 2, -4]} intensity={1.45} color="#20c7e8" />

      <Sparkles
        count={65}
        scale={[8, 7, 5]}
        size={2.1}
        speed={0.35}
        opacity={0.45}
        color="#20C7E8"
      />

      <gridHelper args={[14, 24, '#20c7e8', '#132a4a']} position={[0, -3.15, 0]} />

      <group>
        {/* Kidneys Group */}
        <group ref={kidneysGroupRef}>
          {([-1, 1] as const).map((side) => (
            <group
              key={side}
              ref={side === -1 ? rightKidneyRef : leftKidneyRef}
              position={[side * 1.45, 1.55, 0]}
              rotation={[0, 0, side * -0.22]}
            >
              <mesh
                geometry={kidneyLobeGeo}
                scale={[side, 1, 1]}
                castShadow={!isSoftwareGl}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectOrgan('reins');
                }}
              >
                <meshPhysicalMaterial
                  color={isXray ? '#20C7E8' : '#a63d52'}
                  roughness={0.22}
                  metalness={0.05}
                  clearcoat={0.85}
                  clearcoatRoughness={0.18}
                  transparent
                  opacity={kidneyOpacity}
                  wireframe={isXray}
                  ior={1.42}
                />
              </mesh>

              <mesh
                position={[side * -0.24, -0.05, 0]}
                scale={[1.25, 0.85, 0.72]}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectOrgan('reins');
                }}
              >
                <sphereGeometry args={[0.25, 20, 16]} />
                <meshStandardMaterial
                  color={isXray ? '#6CE1FF' : '#d4b69a'}
                  roughness={0.48}
                  metalness={0.08}
                  transparent
                  opacity={isXray ? 0.45 : 0.9}
                />
              </mesh>

              <mesh
                position={[side * -0.42, 0.08, 0.04]}
                rotation={[0, 0, side * (Math.PI / 2.2)]}
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectOrgan('reins');
                }}
              >
                <cylinderGeometry args={[0.06, 0.07, 0.55, 14]} />
                <meshStandardMaterial
                  color={isXray ? '#1266B3' : '#b23a48'}
                  roughness={0.45}
                  transparent={isXray}
                  opacity={isXray ? 0.5 : 1}
                />
              </mesh>

              {side === 1 && (
                <mesh
                  ref={calycealStoneRef}
                  position={[0.16, -0.1, 0.14]}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectOrgan('calcul');
                  }}
                >
                  <icosahedronGeometry args={[0.11, 1]} />
                  <meshStandardMaterial
                    color="#ffd17a"
                    emissive="#a86400"
                    emissiveIntensity={isXray || isLaserFocus ? 1.15 : 0.65}
                    roughness={0.5}
                  />
                </mesh>
              )}
            </group>
          ))}

          <HotspotTag
            position={[-1.95, 2.25, 0.3]}
            label={isAr ? 'الكلية · القشرة' : 'Reins · Parenchyme'}
            metric="11.5 cm"
            active={selectedOrgan === 'reins'}
            onClick={() => onSelectOrgan('reins')}
            visible={showHotspots}
          />
        </group>

        {/* Ureters */}
        <group>
          <mesh
            geometry={rightUreterGeo}
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('ureteres');
            }}
          >
            <meshPhysicalMaterial
              color={isXray ? '#6CE1FF' : '#3bb8d6'}
              roughness={0.25}
              metalness={0.12}
              transparent
              opacity={isXray ? 0.5 : 0.85}
              wireframe={isXray}
            />
          </mesh>
          <mesh
            geometry={leftUreterGeo}
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('ureteres');
            }}
          >
            <meshPhysicalMaterial
              color={isXray ? '#6CE1FF' : '#3bb8d6'}
              roughness={0.25}
              metalness={0.12}
              transparent
              opacity={isXray ? 0.5 : 0.85}
              wireframe={isXray}
            />
          </mesh>
          <HotspotTag
            position={[-1.12, 0.4, 0.25]}
            label={isAr ? 'الحالب' : 'Uretère'}
            metric="28 cm"
            active={selectedOrgan === 'ureteres'}
            onClick={() => onSelectOrgan('ureteres')}
            visible={showHotspots}
          />
        </group>

        {/* Ureteral Calculus */}
        <group ref={stoneGroupRef} position={[0.87, 0.35, 0.12]}>
          <mesh
            scale={[1.15, 0.9, 1]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('calcul');
            }}
          >
            <icosahedronGeometry args={[0.15, 1]} />
            <meshStandardMaterial
              color="#ffc86b"
              emissive="#8a5200"
              emissiveIntensity={isXray || isLaserFocus ? 1.2 : 0.55}
              roughness={0.58}
            />
          </mesh>
          <mesh>
            <torusGeometry args={[0.24, 0.015, 10, 32]} />
            <meshBasicMaterial color="#ffc86b" transparent opacity={0.75} />
          </mesh>
          <HotspotTag
            position={[0.45, 0.12, 0.2]}
            label={isAr ? 'حصى الحالب' : 'Calcul Urétéral'}
            metric="11 mm · 1150 HU"
            active={selectedOrgan === 'calcul'}
            onClick={() => onSelectOrgan('calcul')}
            visible={showHotspots}
          />
        </group>

        {/* Bladder */}
        <group ref={bladderGroupRef} position={[0, -1.15, 0]}>
          <mesh
            geometry={bladderGeo}
            renderOrder={2}
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('vessie');
            }}
          >
            <meshPhysicalMaterial
              color={isXray ? '#20C7E8' : '#1e6ea8'}
              roughness={0.2}
              metalness={0.08}
              transparent
              opacity={bladderOpacity}
              wireframe={isXray}
              clearcoat={0.85}
              depthWrite={false}
            />
          </mesh>
          <mesh
            position={[0, -0.32, 0]}
            rotation={[Math.PI, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('vessie');
            }}
          >
            <coneGeometry args={[0.38, 0.48, 24]} />
            <meshStandardMaterial color="#3b86b8" roughness={0.4} transparent opacity={0.5} />
          </mesh>
          <HotspotTag
            position={[-1.15, 0.05, 0.35]}
            label={isAr ? 'المثانة' : 'Vessie · Trigone'}
            metric="450 ml"
            active={selectedOrgan === 'vessie'}
            onClick={() => onSelectOrgan('vessie')}
            visible={showHotspots}
          />
        </group>

        {/* Prostate Gland */}
        <group ref={prostateGroupRef} position={[0, -2.08, 0]}>
          <mesh
            position={[-0.16, 0, 0]}
            scale={[0.95, 0.9, 0.85]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('prostate');
            }}
          >
            <sphereGeometry args={[0.36, 24, 20]} />
            <meshPhysicalMaterial
              color={isXray ? '#20C7E8' : '#c27b70'}
              roughness={0.38}
              clearcoat={0.55}
              transparent
              opacity={prostateOpacity}
              wireframe={isXray}
            />
          </mesh>
          <mesh
            position={[0.16, 0, 0]}
            scale={[0.95, 0.9, 0.85]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('prostate');
            }}
          >
            <sphereGeometry args={[0.36, 24, 20]} />
            <meshPhysicalMaterial
              color={isXray ? '#20C7E8' : '#c27b70'}
              roughness={0.38}
              clearcoat={0.55}
              transparent
              opacity={prostateOpacity}
              wireframe={isXray}
            />
          </mesh>
          <mesh
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('prostate');
            }}
          >
            <sphereGeometry args={[0.24, 20, 16]} />
            <meshStandardMaterial
              color={isHolepFocus ? '#6CE1FF' : '#e29a8d'}
              emissive={isHolepFocus ? '#1266B3' : '#000000'}
              emissiveIntensity={isHolepFocus ? 0.65 : 0}
              roughness={0.35}
            />
          </mesh>
          <mesh position={[0, -0.15, 0]}>
            <cylinderGeometry args={[0.055, 0.055, 1.05, 16]} />
            <meshPhysicalMaterial color="#3bb8d6" roughness={0.3} transparent opacity={0.85} />
          </mesh>
          <HotspotTag
            position={[0.85, -0.05, 0.35]}
            label={isAr ? 'البروستات HoLEP' : 'Prostate · Loge HoLEP'}
            metric="65 g"
            active={selectedOrgan === 'prostate'}
            onClick={() => onSelectOrgan('prostate')}
            visible={showHotspots}
          />
        </group>

        {/* High-Frequency Pulsating Holmium-YAG Laser Beam + Volumetric Glow */}
        <group visible={laserActive || isLaserFocus}>
          <mesh
            geometry={laserCoreGeo}
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('laser');
            }}
          >
            <meshBasicMaterial
              ref={laserPulseMatRef}
              color="#adecff"
              transparent
              opacity={0.92}
            />
          </mesh>
          <mesh geometry={laserHaloGeo}>
            <meshBasicMaterial
              ref={laserHaloMatRef}
              color="#20C7E8"
              transparent
              opacity={0.28}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
          <mesh
            ref={laserTipRef}
            position={[0.87, 0.25, 0.12]}
            onClick={(e) => {
              e.stopPropagation();
              onSelectOrgan('laser');
            }}
          >
            <sphereGeometry args={[0.068, 16, 16]} />
            <meshBasicMaterial color="#6ce1ff" />
          </mesh>
          <HotspotTag
            position={[0.55, -1.25, 0.3]}
            label={isAr ? 'ليزر Holmium' : 'Fibre Laser 120W'}
            metric="2100 nm"
            active={selectedOrgan === 'laser'}
            onClick={() => onSelectOrgan('laser')}
            visible={showHotspots && (laserActive || isLaserFocus)}
          />
        </group>
      </group>

      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping={!isSoftwareGl}
        dampingFactor={0.06}
        autoRotate={autoRotate && !isSoftwareGl}
        autoRotateSpeed={0.85}
        minDistance={2.8}
        maxDistance={12}
        maxPolarAngle={Math.PI * 0.85}
        onStart={() => {
          transitioningRef.current = false;
        }}
      />
    </>
  );
};

export const AtlasCanvas: React.FC<AtlasCanvasProps> = (props) => {
  return (
    <div dir="ltr" className="w-full h-full cursor-grab active:cursor-grabbing">
      <Canvas
        shadows={!props.isSoftwareGl}
        dpr={props.isSoftwareGl ? 1 : [1, 2]}
        camera={{ position: [0, 0.4, 7.6], fov: 44, near: 0.1, far: 100 }}
        gl={{
          antialias: !props.isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
      >
        <UrinaryAnatomyScene {...props} />
      </Canvas>
    </div>
  );
};
