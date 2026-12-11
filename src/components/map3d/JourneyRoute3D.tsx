import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { createRoadCurve, createTerrainRibbonGeometry } from './terrainUtils';

interface JourneyRoute3DProps {
  activeRouteT: number;
  isReplaying: boolean;
}

const PARTICLE_COUNT = 12;

export default function JourneyRoute3D({ activeRouteT, isReplaying }: JourneyRoute3DProps) {
  const particlesRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const curve = useMemo(() => createRoadCurve(), []);

  // Full dark forest green embedded route strip
  const mainRouteGeo = useMemo(
    () => createTerrainRibbonGeometry(curve, 160, 0.11, 0.036),
    [curve]
  );

  // Highlighted golden-white segment up to the active destination
  const activeSegmentGeo = useMemo(() => {
    const clampedT = Math.max(0.04, Math.min(1, activeRouteT));
    const subPoints = [];
    const steps = 48;
    for (let i = 0; i <= steps; i++) {
      subPoints.push(curve.getPointAt((i / steps) * clampedT));
    }
    const subCurve = new THREE.CatmullRomCurve3(subPoints);
    return createTerrainRibbonGeometry(subCurve, 80, 0.065, 0.044);
  }, [curve, activeRouteT]);

  // Animate glowing light particles traveling along the embedded road
  useFrame(({ clock }) => {
    if (!particlesRef.current) return;
    const elapsed = clock.getElapsedTime();
    const speed = isReplaying ? 0.14 : 0.075;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const t = (elapsed * speed + i / PARTICLE_COUNT) % 1;
      const pos = curve.getPointAt(t);
      dummy.position.set(pos.x, pos.y + 0.055, pos.z);
      const pulse = 0.85 + Math.sin(elapsed * 4 + i) * 0.25;
      dummy.scale.set(pulse, pulse, pulse);
      dummy.updateMatrix();
      particlesRef.current.setMatrixAt(i, dummy.matrix);
    }
    particlesRef.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      {/* Dark Forest Green Main Route (#243F32) embedded in terrain */}
      <mesh geometry={mainRouteGeo} receiveShadow>
        <meshStandardMaterial color="#243F32" roughness={0.65} />
      </mesh>

      {/* Soft Golden-White Active Route Highlight (#E9D7A5) */}
      <mesh geometry={activeSegmentGeo}>
        <meshBasicMaterial color="#E9D7A5" transparent opacity={0.92} />
      </mesh>

      {/* Subtle Animated Light Particles along the route */}
      <instancedMesh ref={particlesRef} args={[undefined, undefined, PARTICLE_COUNT]}>
        <sphereGeometry args={[0.065, 12, 12]} />
        <meshBasicMaterial color="#E9D7A5" />
      </instancedMesh>
    </group>
  );
}
