import { useMemo, useRef, useEffect } from 'react';
import * as THREE from 'three';
import {
  TERRAIN_WIDTH,
  TERRAIN_DEPTH,
  getTerrainHeight,
  createRoadCurve,
  createTerrainRibbonGeometry,
} from './terrainUtils';

const COLOR_VALLEY = new THREE.Color('#A9B19A'); // Sage green
const COLOR_MID = new THREE.Color('#97A487');
const COLOR_ELEVATED = new THREE.Color('#879477'); // Muted olive
const COLOR_WATER = new THREE.Color('#94A99A');

export default function TerrainMesh() {
  const treeTrunksRef = useRef<THREE.InstancedMesh>(null);
  const pineCanopiesRef = useRef<THREE.InstancedMesh>(null);
  const roundCanopiesRef = useRef<THREE.InstancedMesh>(null);

  // Procedural displaced terrain geometry with vertex colors
  const terrainGeo = useMemo(() => {
    const segX = 110;
    const segZ = 75;
    const geo = new THREE.PlaneGeometry(TERRAIN_WIDTH, TERRAIN_DEPTH, segX, segZ);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const tmpColor = new THREE.Color();

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      const y = getTerrainHeight(x, z);
      pos.setY(i, y);

      // Blend sage -> muted olive based on elevation
      const t = THREE.MathUtils.clamp((y - 0.2) / 1.55, 0, 1);
      if (y < 0.24) {
        tmpColor.copy(COLOR_WATER).lerp(COLOR_VALLEY, 0.45);
      } else if (t < 0.5) {
        tmpColor.copy(COLOR_VALLEY).lerp(COLOR_MID, t * 2);
      } else {
        tmpColor.copy(COLOR_MID).lerp(COLOR_ELEVATED, (t - 0.5) * 2);
      }

      colors[i * 3] = tmpColor.r;
      colors[i * 3 + 1] = tmpColor.g;
      colors[i * 3 + 2] = tmpColor.b;
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    return geo;
  }, []);

  // Winding embedded road bed + curbs
  const { roadBedGeo, roadCurbGeo } = useMemo(() => {
    const curve = createRoadCurve();
    return {
      roadBedGeo: createTerrainRibbonGeometry(curve, 160, 0.34, 0.025),
      roadCurbGeo: createTerrainRibbonGeometry(curve, 160, 0.41, 0.014),
    };
  }, []);

  // Instanced miniature trees (avoiding road & building footprints)
  const treeData = useMemo(() => {
    const curve = createRoadCurve();
    const roadSamples = curve.getSpacedPoints(80);
    const buildings = [
      new THREE.Vector2(-5.2, 1.8),
      new THREE.Vector2(0.1, -1.6),
      new THREE.Vector2(5.3, 1.0),
    ];

    const pines: { x: number; y: number; z: number; scale: number }[] = [];
    const rounds: { x: number; y: number; z: number; scale: number }[] = [];

    // Deterministic pseudo-random generator
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < 220; i++) {
      const x = (rand() - 0.5) * (TERRAIN_WIDTH - 2.2);
      const z = (rand() - 0.5) * (TERRAIN_DEPTH - 2.0);
      const y = getTerrainHeight(x, z);

      // Skip low water basin
      if (y < 0.28) continue;

      // Skip near buildings
      const nearBuilding = buildings.some((b) => Math.hypot(x - b.x, z - b.y) < 1.55);
      if (nearBuilding) continue;

      // Skip near road
      const nearRoad = roadSamples.some((rp) => Math.hypot(x - rp.x, z - rp.z) < 0.82);
      if (nearRoad) continue;

      const scale = 0.72 + rand() * 0.55;
      if (pines.length + rounds.length >= 88) break;

      if (rand() > 0.45) {
        pines.push({ x, y, z, scale });
      } else {
        rounds.push({ x, y, z, scale });
      }
    }

    return { pines, rounds };
  }, []);

  useEffect(() => {
    const dummy = new THREE.Object3D();
    const allTrees = [...treeData.pines, ...treeData.rounds];

    if (treeTrunksRef.current) {
      allTrees.forEach((t, i) => {
        dummy.position.set(t.x, t.y + 0.1 * t.scale, t.z);
        dummy.scale.set(t.scale, t.scale, t.scale);
        dummy.updateMatrix();
        treeTrunksRef.current!.setMatrixAt(i, dummy.matrix);
      });
      treeTrunksRef.current.instanceMatrix.needsUpdate = true;
    }

    if (pineCanopiesRef.current) {
      treeData.pines.forEach((t, i) => {
        dummy.position.set(t.x, t.y + 0.36 * t.scale, t.z);
        dummy.scale.set(t.scale, t.scale, t.scale);
        dummy.updateMatrix();
        pineCanopiesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      pineCanopiesRef.current.instanceMatrix.needsUpdate = true;
    }

    if (roundCanopiesRef.current) {
      treeData.rounds.forEach((t, i) => {
        dummy.position.set(t.x, t.y + 0.32 * t.scale, t.z);
        dummy.scale.set(t.scale, t.scale, t.scale);
        dummy.updateMatrix();
        roundCanopiesRef.current!.setMatrixAt(i, dummy.matrix);
      });
      roundCanopiesRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [treeData]);

  const totalTrees = treeData.pines.length + treeData.rounds.length;

  return (
    <group>
      {/* Architectural Model Base Plinth */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <boxGeometry args={[TERRAIN_WIDTH + 0.35, 0.48, TERRAIN_DEPTH + 0.35]} />
        <meshStandardMaterial color="#DED2BE" roughness={0.85} metalness={0.05} />
      </mesh>

      {/* Main Displaced Terrain */}
      <mesh geometry={terrainGeo} receiveShadow castShadow>
        <meshStandardMaterial
          vertexColors
          roughness={0.88}
          metalness={0.04}
          flatShading={false}
        />
      </mesh>

      {/* Calm Valley Water Accent */}
      <mesh position={[2.4, 0.21, 3.3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[1.65, 36]} />
        <meshStandardMaterial
          color="#9AB0A3"
          roughness={0.22}
          metalness={0.18}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Road Curb (slightly wider warm sand) */}
      <mesh geometry={roadCurbGeo} receiveShadow>
        <meshStandardMaterial color="#C8B696" roughness={0.9} />
      </mesh>

      {/* Winding Beige Road Surface */}
      <mesh geometry={roadBedGeo} receiveShadow>
        <meshStandardMaterial color="#D6C5A6" roughness={0.82} />
      </mesh>

      {/* Instanced Tree Trunks */}
      <instancedMesh
        ref={treeTrunksRef}
        args={[undefined, undefined, totalTrees]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[0.035, 0.05, 0.24, 6]} />
        <meshStandardMaterial color="#7D6B54" roughness={0.9} />
      </instancedMesh>

      {/* Instanced Pine Canopies */}
      <instancedMesh
        ref={pineCanopiesRef}
        args={[undefined, undefined, treeData.pines.length]}
        castShadow
        receiveShadow
      >
        <coneGeometry args={[0.19, 0.52, 8]} />
        <meshStandardMaterial color="#243F32" roughness={0.82} />
      </instancedMesh>

      {/* Instanced Rounded Canopies */}
      <instancedMesh
        ref={roundCanopiesRef}
        args={[undefined, undefined, treeData.rounds.length]}
        castShadow
        receiveShadow
      >
        <dodecahedronGeometry args={[0.2, 1]} />
        <meshStandardMaterial color="#6F7D5B" roughness={0.85} />
      </instancedMesh>
    </group>
  );
}
