import { useEffect, useRef } from 'react';
import { Canvas, useThree } from '@react-three/fiber';
import { OrbitControls, ContactShadows } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import gsap from 'gsap';
import type { MapDestination } from '../../data/siteData';
import TerrainMesh from './TerrainMesh';
import LocationStructures from './LocationStructures';
import JourneyRoute3D from './JourneyRoute3D';
import { LOCATION_3D_MAP } from './terrainUtils';

const INITIAL_CAMERA_POS: [number, number, number] = [0, 10.2, 13.4];
const INITIAL_TARGET: [number, number, number] = [0, 0.55, 0.3];

interface CameraRigProps {
  destinations: MapDestination[];
  selectedDest: MapDestination | null;
  focusTrigger: number;
  resetTrigger: number;
  replayTrigger: number;
  onSelect: (dest: MapDestination, fromReplay?: boolean) => void;
  onReplayStateChange: (replaying: boolean) => void;
}

function CameraRig({
  destinations,
  selectedDest,
  focusTrigger,
  resetTrigger,
  replayTrigger,
  onSelect,
  onReplayStateChange,
}: CameraRigProps) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const tweenRef = useRef<gsap.core.Timeline | gsap.core.Tween | null>(null);

  const killTweens = () => {
    if (tweenRef.current) {
      tweenRef.current.kill();
      tweenRef.current = null;
    }
  };

  // Focus camera smoothly on selected destination
  useEffect(() => {
    if (focusTrigger === 0 || !selectedDest || !controlsRef.current) return;
    const cfg = LOCATION_3D_MAP[selectedDest.id];
    if (!cfg) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const controls = controlsRef.current;
    killTweens();

    if (prefersReduced) {
      camera.position.set(...cfg.cameraOffset);
      controls.target.set(cfg.position[0], cfg.position[1] + 0.4, cfg.position[2]);
      controls.update();
      return;
    }

    const tl = gsap.timeline();
    tl.to(
      camera.position,
      {
        x: cfg.cameraOffset[0],
        y: cfg.cameraOffset[1],
        z: cfg.cameraOffset[2],
        duration: 1.25,
        ease: 'power3.inOut',
      },
      0
    ).to(
      controls.target,
      {
        x: cfg.position[0],
        y: cfg.position[1] + 0.4,
        z: cfg.position[2],
        duration: 1.25,
        ease: 'power3.inOut',
        onUpdate: () => controls.update(),
      },
      0
    );
    tweenRef.current = tl;
  }, [focusTrigger, selectedDest, camera]);

  // Reset camera to initial overview
  useEffect(() => {
    if (resetTrigger === 0 || !controlsRef.current) return;
    const controls = controlsRef.current;
    killTweens();
    onReplayStateChange(false);

    const tl = gsap.timeline();
    tl.to(
      camera.position,
      {
        x: INITIAL_CAMERA_POS[0],
        y: INITIAL_CAMERA_POS[1],
        z: INITIAL_CAMERA_POS[2],
        duration: 1.2,
        ease: 'power3.inOut',
      },
      0
    ).to(
      controls.target,
      {
        x: INITIAL_TARGET[0],
        y: INITIAL_TARGET[1],
        z: INITIAL_TARGET[2],
        duration: 1.2,
        ease: 'power3.inOut',
        onUpdate: () => controls.update(),
      },
      0
    );
    tweenRef.current = tl;
  }, [resetTrigger, camera, onReplayStateChange]);

  // Replay Journey through all 3 locations
  useEffect(() => {
    if (replayTrigger === 0 || !controlsRef.current) return;
    const controls = controlsRef.current;
    killTweens();
    onReplayStateChange(true);

    const tl = gsap.timeline({
      onComplete: () => {
        onReplayStateChange(false);
      },
    });

    destinations.forEach((dest, idx) => {
      const cfg = LOCATION_3D_MAP[dest.id];
      if (!cfg) return;

      tl.addLabel(`stop-${idx}`)
        .to(camera.position, {
          x: cfg.cameraOffset[0],
          y: cfg.cameraOffset[1],
          z: cfg.cameraOffset[2],
          duration: 1.35,
          ease: 'power2.inOut',
          onStart: () => onSelect(dest, true),
        })
        .to(
          controls.target,
          {
            x: cfg.position[0],
            y: cfg.position[1] + 0.4,
            z: cfg.position[2],
            duration: 1.35,
            ease: 'power2.inOut',
            onUpdate: () => controls.update(),
          },
          `stop-${idx}`
        )
        .to({}, { duration: 1.0 });
    });

    // Return to balanced overview at the end
    tl.addLabel('overview')
      .to(camera.position, {
        x: INITIAL_CAMERA_POS[0],
        y: INITIAL_CAMERA_POS[1],
        z: INITIAL_CAMERA_POS[2],
        duration: 1.3,
        ease: 'power2.inOut',
      })
      .to(
        controls.target,
        {
          x: INITIAL_TARGET[0],
          y: INITIAL_TARGET[1],
          z: INITIAL_TARGET[2],
          duration: 1.3,
          ease: 'power2.inOut',
          onUpdate: () => controls.update(),
        },
        'overview'
      );

    tweenRef.current = tl;
    return () => {
      tl.kill();
    };
  }, [replayTrigger, destinations, camera, onSelect, onReplayStateChange]);

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      target={INITIAL_TARGET}
      enableDamping
      dampingFactor={0.07}
      enablePan={false}
      minDistance={7.2}
      maxDistance={20.5}
      minPolarAngle={Math.PI * 0.16}
      maxPolarAngle={Math.PI * 0.43}
      rotateSpeed={0.7}
      zoomSpeed={0.8}
      onStart={() => {
        killTweens();
        onReplayStateChange(false);
      }}
    />
  );
}

interface TerrainMapCanvasProps {
  destinations: MapDestination[];
  selectedDest: MapDestination | null;
  focusTrigger: number;
  resetTrigger: number;
  replayTrigger: number;
  isReplaying: boolean;
  onSelect: (dest: MapDestination, fromReplay?: boolean) => void;
  onReplayStateChange: (replaying: boolean) => void;
  onWebGLError: () => void;
}

export default function TerrainMapCanvas({
  destinations,
  selectedDest,
  focusTrigger,
  resetTrigger,
  replayTrigger,
  isReplaying,
  onSelect,
  onReplayStateChange,
  onWebGLError,
}: TerrainMapCanvasProps) {
  const activeRouteT = selectedDest
    ? LOCATION_3D_MAP[selectedDest.id]?.routeT ?? 0.14
    : 0.14;

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: INITIAL_CAMERA_POS, fov: 40, near: 0.1, far: 100 }}
      onCreated={({ gl }) => {
        if (!gl.getContext()) {
          onWebGLError();
        }
      }}
      style={{ background: '#F8F6EF' }}
    >
      <color attach="background" args={['#F8F6EF']} />
      <fog attach="fog" args={['#F8F6EF', 22, 36]} />

      {/* Soft Architectural Daylight Lighting */}
      <ambientLight intensity={0.78} color="#FFFBF2" />
      <hemisphereLight args={['#FFFDF8', '#A9B19A', 0.45]} />
      <directionalLight
        position={[11, 16, 9]}
        intensity={1.35}
        color="#FFF6E5"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={9}
        shadow-camera-bottom={-9}
        shadow-bias={-0.0005}
      />

      {/* Miniature Architectural Landscape Model */}
      <TerrainMesh />

      {/* Embedded 3D Journey Route + Particles */}
      <JourneyRoute3D activeRouteT={activeRouteT} isReplaying={isReplaying} />

      {/* Three Interactive 3D Business Locations */}
      <LocationStructures
        destinations={destinations}
        selectedId={selectedDest?.id ?? null}
        onSelect={(dest) => onSelect(dest, false)}
      />

      {/* Soft Contact Shadows under the terrain model */}
      <ContactShadows
        position={[0, -0.47, 0]}
        opacity={0.28}
        scale={24}
        blur={2.4}
        far={4}
        color="#243F32"
      />

      {/* Smooth Camera & OrbitControls */}
      <CameraRig
        destinations={destinations}
        selectedDest={selectedDest}
        focusTrigger={focusTrigger}
        resetTrigger={resetTrigger}
        replayTrigger={replayTrigger}
        onSelect={onSelect}
        onReplayStateChange={onReplayStateChange}
      />
    </Canvas>
  );
}
