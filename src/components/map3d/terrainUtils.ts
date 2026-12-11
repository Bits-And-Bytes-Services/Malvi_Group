import * as THREE from 'three';

export const TERRAIN_WIDTH = 18;
export const TERRAIN_DEPTH = 12;

export interface Location3DConfig {
  id: string;
  index: number;
  position: [number, number, number];
  cameraOffset: [number, number, number];
  routeT: number;
}

/**
 * Deterministic rolling-hills + valley heightfield for the miniature architectural model.
 * Keeps the 3 business locations on distinct, readable plateaus/hills.
 */
export function getRawTerrainHeight(x: number, z: number): number {
  // Base gentle undulation
  let h =
    Math.sin(x * 0.34 + 0.5) * Math.cos(z * 0.42 - 0.3) * 0.35 +
    Math.sin(x * 0.65 - z * 0.45) * 0.14;

  // Location 01 plateau (Builders & Developers) around (-5.2, 1.8)
  const d1 = Math.hypot(x - -5.2, z - 1.8);
  h += Math.exp(-(d1 * d1) / 5.2) * 0.85;

  // Location 02 hill (Construction & Contracts) around (0.1, -1.6)
  const d2 = Math.hypot(x - 0.1, z - -1.6);
  h += Math.exp(-(d2 * d2) / 5.8) * 1.35;

  // Location 03 terrace (Hospitality & Stays) around (5.3, 1.0)
  const d3 = Math.hypot(x - 5.3, z - 1.0);
  h += Math.exp(-(d3 * d3) / 5.4) * 1.1;

  // Soft scenic valley/basin in front-center-right
  const dValley = Math.hypot(x - 2.4, z - 3.3);
  h -= Math.exp(-(dValley * dValley) / 4.5) * 0.48;

  // Gentle edge falloff so the model sits cleanly on its plinth
  const edgeX = Math.max(0, (Math.abs(x) - (TERRAIN_WIDTH * 0.42)) / (TERRAIN_WIDTH * 0.12));
  const edgeZ = Math.max(0, (Math.abs(z) - (TERRAIN_DEPTH * 0.4)) / (TERRAIN_DEPTH * 0.14));
  const edgeFactor = Math.min(1, Math.hypot(edgeX, edgeZ));
  h *= 1 - edgeFactor * 0.55;

  return Math.max(0.05, h + 0.42);
}

/**
 * Blends smooth height with subtle architectural contour stepping
 * for a miniature topographic landscape-model feel.
 */
export function getTerrainHeight(x: number, z: number): number {
  const smooth = getRawTerrainHeight(x, z);
  const stepSize = 0.14;
  const stepped = Math.round(smooth / stepSize) * stepSize;
  return THREE.MathUtils.lerp(smooth, stepped, 0.24);
}

export const LOCATION_3D_MAP: Record<string, Location3DConfig> = {
  'dest-developments': {
    id: 'dest-developments',
    index: 0,
    position: [-5.2, getTerrainHeight(-5.2, 1.8), 1.8],
    cameraOffset: [-2.2, 5.2, 7.6],
    routeT: 0.14,
  },
  'dest-construction': {
    id: 'dest-construction',
    index: 1,
    position: [0.1, getTerrainHeight(0.1, -1.6), -1.6],
    cameraOffset: [0.4, 5.6, 7.2],
    routeT: 0.5,
  },
  'dest-hospitality': {
    id: 'dest-hospitality',
    index: 2,
    position: [5.3, getTerrainHeight(5.3, 1.0), 1.0],
    cameraOffset: [3.2, 5.0, 7.4],
    routeT: 0.86,
  },
};

/**
 * Winding 3D road curve passing through all 3 business locations.
 */
export function createRoadCurve(): THREE.CatmullRomCurve3 {
  const controlPoints: [number, number][] = [
    [-7.6, 3.3],
    [-5.2, 1.8], // Location 01
    [-2.7, 0.4],
    [0.1, -1.6], // Location 02
    [2.7, -0.5],
    [5.3, 1.0], // Location 03
    [7.6, 2.3],
  ];

  const points3D = controlPoints.map(
    ([x, z]) => new THREE.Vector3(x, getTerrainHeight(x, z) + 0.045, z)
  );

  return new THREE.CatmullRomCurve3(points3D, false, 'catmullrom', 0.45);
}

/**
 * Generates an embedded ribbon BufferGeometry that hugs the terrain surface.
 */
export function createTerrainRibbonGeometry(
  curve: THREE.CatmullRomCurve3,
  segments: number,
  halfWidth: number,
  yOffset: number
): THREE.BufferGeometry {
  const pts = curve.getSpacedPoints(segments);
  const positions: number[] = [];
  const uvs: number[] = [];
  const indices: number[] = [];

  for (let i = 0; i < pts.length; i++) {
    const p = pts[i];
    const tangent = curve.getTangentAt(i / segments).normalize();
    const normal = new THREE.Vector3(-tangent.z, 0, tangent.x).normalize();

    const leftX = p.x + normal.x * halfWidth;
    const leftZ = p.z + normal.z * halfWidth;
    const rightX = p.x - normal.x * halfWidth;
    const rightZ = p.z - normal.z * halfWidth;

    const leftY = getTerrainHeight(leftX, leftZ) + yOffset;
    const rightY = getTerrainHeight(rightX, rightZ) + yOffset;

    positions.push(leftX, leftY, leftZ);
    positions.push(rightX, rightY, rightZ);

    const u = i / segments;
    uvs.push(u, 0, u, 1);

    if (i < pts.length - 1) {
      const a = i * 2;
      const b = i * 2 + 1;
      const c = (i + 1) * 2;
      const d = (i + 1) * 2 + 1;
      indices.push(a, b, c, b, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}
