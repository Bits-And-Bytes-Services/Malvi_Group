import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import { Building2, HardHat, BedDouble } from 'lucide-react';
import type { MapDestination } from '../../data/siteData';
import { LOCATION_3D_MAP } from './terrainUtils';

interface LocationStructuresProps {
  destinations: MapDestination[];
  selectedId: string | null;
  onSelect: (dest: MapDestination) => void;
}

function ResidentialBuildings() {
  return (
    <group>
      {/* Landscaped Podium */}
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.92, 0.98, 0.1, 24]} />
        <meshStandardMaterial color="#DED2BE" roughness={0.85} />
      </mesh>
      {/* Main Residential Tower */}
      <mesh position={[-0.18, 0.42, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.48, 0.72, 0.44]} />
        <meshStandardMaterial color="#F4F0E8" roughness={0.75} />
      </mesh>
      <mesh position={[-0.18, 0.8, -0.05]} castShadow>
        <boxGeometry args={[0.52, 0.06, 0.48]} />
        <meshStandardMaterial color="#B9A078" roughness={0.7} />
      </mesh>
      {/* Recessed Window Strip */}
      <mesh position={[-0.18, 0.44, 0.175]}>
        <boxGeometry args={[0.34, 0.5, 0.02]} />
        <meshStandardMaterial color="#243F32" roughness={0.35} metalness={0.2} />
      </mesh>

      {/* Secondary Residential Wing */}
      <mesh position={[0.32, 0.28, 0.16]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.46, 0.36]} />
        <meshStandardMaterial color="#FAF7F2" roughness={0.75} />
      </mesh>
      <mesh position={[0.32, 0.53, 0.16]} castShadow>
        <boxGeometry args={[0.46, 0.05, 0.4]} />
        <meshStandardMaterial color="#B9A078" roughness={0.7} />
      </mesh>
    </group>
  );
}

function ConstructionStructure() {
  return (
    <group>
      {/* Site Base Pad */}
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.08, 1.25]} />
        <meshStandardMaterial color="#D6C5A6" roughness={0.9} />
      </mesh>

      {/* Concrete Floor Slabs */}
      {[0.14, 0.34, 0.54].map((y, idx) => (
        <mesh key={idx} position={[-0.15, y, 0.05]} castShadow receiveShadow>
          <boxGeometry args={[0.72, 0.05, 0.56]} />
          <meshStandardMaterial color="#EAE3D5" roughness={0.85} />
        </mesh>
      ))}

      {/* Structural Columns */}
      {[
        [-0.45, -0.18],
        [0.15, -0.18],
        [-0.45, 0.28],
        [0.15, 0.28],
      ].map(([cx, cz], i) => (
        <mesh key={i} position={[cx, 0.36, cz]} castShadow>
          <boxGeometry args={[0.06, 0.56, 0.06]} />
          <meshStandardMaterial color="#B9A078" roughness={0.8} />
        </mesh>
      ))}

      {/* Miniature Tower Crane */}
      <group position={[0.46, 0.06, -0.22]}>
        {/* Mast */}
        <mesh position={[0, 0.55, 0]} castShadow>
          <boxGeometry args={[0.07, 1.1, 0.07]} />
          <meshStandardMaterial color="#C8A96E" roughness={0.55} metalness={0.25} />
        </mesh>
        {/* Jib */}
        <mesh position={[-0.32, 1.08, 0]} castShadow>
          <boxGeometry args={[1.05, 0.05, 0.06]} />
          <meshStandardMaterial color="#C8A96E" roughness={0.55} metalness={0.25} />
        </mesh>
        {/* Counterweight */}
        <mesh position={[0.16, 1.06, 0]} castShadow>
          <boxGeometry args={[0.18, 0.1, 0.1]} />
          <meshStandardMaterial color="#243F32" roughness={0.7} />
        </mesh>
      </group>
    </group>
  );
}

function HospitalityResort() {
  return (
    <group>
      {/* Stone Terrace */}
      <mesh position={[0, 0.04, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.55, 0.08, 1.25]} />
        <meshStandardMaterial color="#DED2BE" roughness={0.85} />
      </mesh>

      {/* Main Villa Pavilion */}
      <mesh position={[-0.22, 0.22, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.3, 0.48]} />
        <meshStandardMaterial color="#F4F0E8" roughness={0.75} />
      </mesh>
      {/* Warm Timber Roof */}
      <mesh position={[-0.22, 0.42, -0.15]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.56, 0.22, 4]} />
        <meshStandardMaterial color="#B9A078" roughness={0.75} />
      </mesh>

      {/* Secondary Guest Pavilion */}
      <mesh position={[0.38, 0.19, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.42, 0.24, 0.42]} />
        <meshStandardMaterial color="#FAF7F2" roughness={0.75} />
      </mesh>
      <mesh position={[0.38, 0.36, -0.05]} rotation={[0, Math.PI / 4, 0]} castShadow>
        <coneGeometry args={[0.34, 0.16, 4]} />
        <meshStandardMaterial color="#B9A078" roughness={0.75} />
      </mesh>

      {/* Infinity Pool */}
      <mesh position={[0.05, 0.09, 0.32]} receiveShadow>
        <boxGeometry args={[0.92, 0.03, 0.36]} />
        <meshStandardMaterial color="#8BA89E" roughness={0.18} metalness={0.22} />
      </mesh>
    </group>
  );
}

interface MarkerPinProps {
  dest: MapDestination;
  index: number;
  position: [number, number, number];
  isSelected: boolean;
  onSelect: (dest: MapDestination) => void;
}

function MarkerPin({ dest, index, position, isSelected, onSelect }: MarkerPinProps) {
  const floatRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (floatRef.current) {
      const hoverLift = hovered || isSelected ? 0.16 : 0;
      floatRef.current.position.y =
        1.42 + hoverLift + Math.sin(t * 2.1 + index * 1.4) * 0.06;
    }
    if (ringRef.current) {
      const scale = isSelected ? 1 + Math.sin(t * 3.2) * 0.08 : hovered ? 1.05 : 0.92;
      ringRef.current.scale.set(scale, scale, 1);
    }
  });

  const Icon =
    index === 0 ? Building2 : index === 1 ? HardHat : BedDouble;

  return (
    <group position={position}>
      {/* Miniature Architectural Structure */}
      {index === 0 && <ResidentialBuildings />}
      {index === 1 && <ConstructionStructure />}
      {index === 2 && <HospitalityResort />}

      {/* Glowing Ground Selection Ring */}
      <mesh
        ref={ringRef}
        position={[0, 0.09, 0]}
        rotation={[-Math.PI / 2, 0, 0]}
      >
        <ringGeometry args={[0.95, 1.1, 40]} />
        <meshBasicMaterial
          color={isSelected ? '#E9D7A5' : hovered ? '#B9A078' : '#243F32'}
          transparent
          opacity={isSelected ? 0.92 : hovered ? 0.7 : 0.28}
        />
      </mesh>

      {/* Soft Vertical Marker Stem */}
      <mesh position={[0, 0.85, 0]}>
        <cylinderGeometry args={[0.018, 0.018, 1.05, 8]} />
        <meshStandardMaterial
          color={isSelected ? '#E9D7A5' : '#243F32'}
          roughness={0.5}
        />
      </mesh>

      {/* Floating Circular 3D Marker */}
      <group
        ref={floatRef}
        position={[0, 1.42, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(dest);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        {/* 3D Medallion Disc */}
        <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
          <cylinderGeometry args={[0.32, 0.32, 0.07, 28]} />
          <meshStandardMaterial
            color={isSelected ? '#243F32' : '#F4F0E8'}
            roughness={0.4}
            metalness={0.12}
          />
        </mesh>

        {/* Crisp Interactive HTML Badge synced to 3D position */}
        <Html center distanceFactor={13} zIndexRange={[10, 0]}>
          <button
            type="button"
            onClick={() => onSelect(dest)}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            aria-label={`Select ${dest.name}`}
            className={`group flex items-center gap-2 px-3.5 py-2 rounded-full border-2 shadow-md transition-all duration-300 whitespace-nowrap cursor-pointer ${
              isSelected
                ? 'bg-[#243F32] text-[#F4F0E8] border-[#E9D7A5] scale-105'
                : hovered
                ? 'bg-[#243F32] text-[#F4F0E8] border-[#B9A078] scale-105'
                : 'bg-[#F4F0E8]/95 text-[#243F32] border-[#243F32]/80'
            }`}
          >
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[13px] font-bold ${
                isSelected || hovered
                  ? 'bg-[#E9D7A5] text-[#243F32]'
                  : 'bg-[#243F32] text-[#F4F0E8]'
              }`}
            >
              0{index + 1}
            </span>
            <Icon className="w-4 h-4 shrink-0" />
            <span className="font-sans text-[15px] font-semibold tracking-tight">
              {dest.verticalLabel}
            </span>
          </button>
        </Html>
      </group>
    </group>
  );
}

export default function LocationStructures({
  destinations,
  selectedId,
  onSelect,
}: LocationStructuresProps) {
  return (
    <group>
      {destinations.map((dest, index) => {
        const cfg = LOCATION_3D_MAP[dest.id];
        if (!cfg) return null;
        return (
          <MarkerPin
            key={dest.id}
            dest={dest}
            index={index}
            position={cfg.position}
            isSelected={selectedId === dest.id}
            onSelect={onSelect}
          />
        );
      })}
    </group>
  );
}
