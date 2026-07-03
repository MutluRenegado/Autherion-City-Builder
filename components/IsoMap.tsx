/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useMemo, useRef, useEffect, useCallback } from 'react';
import { Canvas, useFrame, useThree, ThreeElements } from '@react-three/fiber';
import { MapControls, Environment, SoftShadows, Instance, Instances, Float, useTexture, Outlines, OrthographicCamera, Html } from '@react-three/drei';
import * as THREE from 'three';
import { MathUtils } from 'three';
import { Grid, BuildingType, TileData, WeatherType } from '../types';
import { GRID_SIZE, BUILDINGS } from '../constants';
import { chunkManager } from '../engine/ChunkManager';
import { presenceService, PlayerPresence } from '../services/social/PresenceService';
import { authService } from '../services/social/AuthService';
import { eventBus } from '../engine/events/EventBus';

// Fix for TypeScript not recognizing R3F elements in JSX
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

// --- Constants & Helpers ---
const WORLD_OFFSET = GRID_SIZE / 2 - 0.5;
const gridToWorld = (x: number, y: number) => [x - WORLD_OFFSET, 0, y - WORLD_OFFSET] as [number, number, number];

// Deterministic random based on coordinates
const getHash = (x: number, y: number) => Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
const getRandomRange = (min: number, max: number) => Math.random() * (max - min) + min;

// Shared Geometries
const boxGeo = new THREE.BoxGeometry(1, 1, 1);
const cylinderGeo = new THREE.CylinderGeometry(1, 1, 1, 8);
const coneGeo = new THREE.ConeGeometry(1, 1, 4);
const sphereGeo = new THREE.SphereGeometry(1, 8, 8);

// --- 1. Advanced Procedural Buildings ---

// FIX: Wrap component in React.memo to ensure TypeScript recognizes it as a component that accepts a 'key' prop.
const WindowBlock = React.memo(({ position, scale }: { position: [number, number, number], scale: [number, number, number] }) => (
  <mesh geometry={boxGeo} position={position} scale={scale}>
    <meshStandardMaterial color="#bfdbfe" emissive="#bfdbfe" emissiveIntensity={0.2} roughness={0.1} metalness={0.8} />
  </mesh>
));

const SmokeStack = ({ position }: { position: [number, number, number] }) => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (ref.current) {
      ref.current.children.forEach((child, i) => {
        const cloud = child as THREE.Mesh;
        cloud.position.y += 0.01 + i * 0.005;
        cloud.scale.addScalar(0.005);
        
        const material = cloud.material as THREE.MeshStandardMaterial;
        if (material) {
          material.opacity -= 0.005;
          if (cloud.position.y > 1.5) {
            cloud.position.y = 0;
            cloud.scale.setScalar(0.1 + Math.random() * 0.1);
            material.opacity = 0.6;
          }
        }
      });
    }
  });

  return (
    <group position={position}>
      <mesh geometry={cylinderGeo} castShadow receiveShadow position={[0, 0.5, 0]} scale={[0.2, 1, 0.2]}>
        <meshStandardMaterial color="#4b5563" />
      </mesh>
      <group ref={ref} position={[0, 1, 0]}>
        {[0, 1, 2].map(i => (
          <mesh key={i} geometry={sphereGeo} position={[Math.random()*0.1, i*0.4, Math.random()*0.1]} scale={0.2}>
            <meshStandardMaterial color="#d1d5db" transparent opacity={0.6} flatShading />
          </mesh>
        ))}
      </group>
    </group>
  );
};

interface BuildingMeshProps {
  type: BuildingType;
  baseColor: string;
  x: number;
  y: number;
  opacity?: number;
  transparent?: boolean;
}

const ProceduralBuilding = React.memo(({ type, baseColor, x, y, opacity = 1, transparent = false }: BuildingMeshProps) => {
  const hash = getHash(x, y);
  const variant = Math.floor(hash * 100); // 0-99
  const rotation = Math.floor(hash * 4) * (Math.PI / 2);
  
  // Color variation
  const color = useMemo(() => {
    const c = new THREE.Color(baseColor);
    // Shift hue and lightness slightly based on hash
    c.offsetHSL(hash * 0.1 - 0.05, 0, hash * 0.2 - 0.1);
    return c;
  }, [baseColor, hash]);

  const mainMat = useMemo(() => new THREE.MeshStandardMaterial({ color, flatShading: true, opacity, transparent, roughness: 0.8 }), [color, opacity, transparent]);
  const accentMat = useMemo(() => new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.7), flatShading: true, opacity, transparent }), [color, opacity, transparent]);
  const roofMat = useMemo(() => new THREE.MeshStandardMaterial({ color: new THREE.Color(color).multiplyScalar(0.5).offsetHSL(0,0,-0.1), flatShading: true, opacity, transparent }), [color, opacity, transparent]);

  const commonProps = { castShadow: true, receiveShadow: true };

  // Buildings are built assuming y=0 is ground level within their group
  // Adjust vertical position to sit on top of ground tile (approx -0.3)
  const yOffset = -0.3;

  return (
    <group rotation={[0, rotation, 0]} position={[0, yOffset, 0]}>
      {(() => {
        switch (type) {
          case BuildingType.Residential:
            if (variant < 33) {
              // Cozy Cottage
              return (
                <>
                  <mesh {...commonProps} material={mainMat} geometry={boxGeo} position={[0, 0.3, 0]} scale={[0.7, 0.6, 0.6]} />
                  <mesh {...commonProps} material={roofMat} geometry={coneGeo} position={[0, 0.75, 0]} scale={[0.6, 0.4, 0.6]} rotation={[0, Math.PI/4, 0]} />
                  <WindowBlock position={[0.2, 0.3, 0.31]} scale={[0.15, 0.2, 0.05]} />
                  <WindowBlock position={[-0.2, 0.3, 0.31]} scale={[0.15, 0.2, 0.05]} />
                  <mesh {...commonProps} material={accentMat} geometry={boxGeo} position={[0, 0.1, 0.32]} scale={[0.15, 0.2, 0.05]} />
                </>
              );
            } else if (variant < 66) {
              // Modern Boxy
              return (
                <>
                  <mesh {...commonProps} material={mainMat} geometry={boxGeo} position={[-0.1, 0.35, 0]} scale={[0.6, 0.7, 0.8]} />
                  <mesh {...commonProps} material={accentMat} geometry={boxGeo} position={[0.25, 0.25, 0.1]} scale={[0.4, 0.5, 0.6]} />
                  <WindowBlock position={[-0.1, 0.5, 0.41]} scale={[0.4, 0.2, 0.05]} />
                </>
              );
            } else {
              // Townhouse
              return (
                <>
                  <mesh {...commonProps} material={mainMat} geometry={boxGeo} position={[0, 0.5, 0]} scale={[0.5, 1, 0.6]} />
                  <mesh {...commonProps} material={roofMat} geometry={boxGeo} position={[0, 1.05, 0]} scale={[0.55, 0.1, 0.65]} />
                  <WindowBlock position={[0, 0.7, 0.31]} scale={[0.3, 0.2, 0.05]} />
                  <WindowBlock position={[0, 0.3, 0.31]} scale={[0.3, 0.2, 0.05]} />
                </>
              );
            }

          case BuildingType.Farm:
            return (
              <g transform="translate(0, 0)"> {/* Dummy tag, actually returning R3F elements */}
                <>
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#eab308'})} geometry={boxGeo} position={[0, 0.1, 0]} scale={[0.9, 0.2, 0.9]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#ca8a04'})} geometry={boxGeo} position={[-0.2, 0.25, -0.2]} scale={[0.3, 0.1, 0.3]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#a16207'})} geometry={cylinderGeo} position={[0.3, 0.3, 0.3]} scale={[0.2, 0.4, 0.2]} />
                </>
              </g>
            ).props.children;

          case BuildingType.LumberCamp:
            return (
              <g>
                <>
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#8b5a2b'})} geometry={boxGeo} position={[0, 0.3, 0]} scale={[0.6, 0.6, 0.5]} />
                  <mesh {...commonProps} material={roofMat} geometry={coneGeo} position={[0, 0.7, 0]} scale={[0.7, 0.3, 0.6]} rotation={[0, Math.PI/4, 0]} />
                  {/* Logs */}
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#78350f'})} geometry={cylinderGeo} position={[0.4, 0.1, 0.3]} scale={[0.08, 0.4, 0.08]} rotation={[Math.PI/2, 0, Math.PI/4]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#78350f'})} geometry={cylinderGeo} position={[0.4, 0.1, 0.1]} scale={[0.08, 0.4, 0.08]} rotation={[Math.PI/2, 0, Math.PI/4]} />
                </>
              </g>
            ).props.children;

          case BuildingType.Mine:
            return (
              <g>
                <>
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#4b5563'})} geometry={boxGeo} position={[0, 0.4, -0.2]} scale={[0.8, 0.8, 0.5]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#1f2937'})} geometry={boxGeo} position={[0, 0.2, 0.1]} scale={[0.4, 0.4, 0.6]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#000000'})} geometry={boxGeo} position={[0, 0.15, 0.41]} scale={[0.2, 0.3, 0.05]} />
                </>
              </g>
            ).props.children;

          case BuildingType.WaterPump:
            return (
              <g>
                <>
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#3b82f6'})} geometry={boxGeo} position={[0, 0.3, 0]} scale={[0.5, 0.6, 0.5]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#1d4ed8'})} geometry={cylinderGeo} position={[0, 0.7, 0]} scale={[0.3, 0.2, 0.3]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#1e3a8a'})} geometry={cylinderGeo} position={[0.3, 0.3, 0]} scale={[0.4, 0.1, 0.1]} rotation={[0, 0, Math.PI/2]} />
                </>
              </g>
            ).props.children;

          case BuildingType.Workshop:
          case BuildingType.Blacksmith:
            return (
              <g>
                <>
                  <mesh {...commonProps} material={mainMat} geometry={boxGeo} position={[0, 0.35, 0]} scale={[0.7, 0.7, 0.6]} />
                  <mesh {...commonProps} material={roofMat} geometry={boxGeo} position={[0, 0.8, 0]} scale={[0.8, 0.2, 0.7]} />
                  <SmokeStack position={[0.2, 0.35, 0]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: type === BuildingType.Blacksmith ? '#ef4444' : '#f59e0b'})} geometry={boxGeo} position={[-0.2, 0.2, 0.31]} scale={[0.2, 0.2, 0.05]} />
                </>
              </g>
            ).props.children;

          case BuildingType.Mill:
            return (
              <g>
                <>
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#fcd34d'})} geometry={cylinderGeo} position={[0, 0.5, 0]} scale={[0.5, 1, 0.5]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#b45309'})} geometry={coneGeo} position={[0, 1.2, 0]} scale={[0.6, 0.4, 0.6]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#fef3c7'})} geometry={boxGeo} position={[0, 0.6, 0.25]} scale={[0.8, 0.1, 0.05]} rotation={[0, 0, Math.PI/4]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#fef3c7'})} geometry={boxGeo} position={[0, 0.6, 0.25]} scale={[0.8, 0.1, 0.05]} rotation={[0, 0, -Math.PI/4]} />
                </>
              </g>
            ).props.children;

          case BuildingType.Bakery:
            return (
              <g>
                <>
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#d97706'})} geometry={boxGeo} position={[0, 0.3, 0]} scale={[0.6, 0.6, 0.8]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#b45309'})} geometry={cylinderGeo} position={[0, 0.6, -0.2]} scale={[0.3, 0.6, 0.3]} rotation={[Math.PI/2, 0, 0]} />
                  <SmokeStack position={[0, 0.3, -0.2]} />
                </>
              </g>
            ).props.children;

          case BuildingType.Market:
            return (
              <g>
                <>
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#e5e7eb'})} geometry={boxGeo} position={[0, 0.05, 0]} scale={[0.9, 0.1, 0.9]} />
                  {/* Stalls */}
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#ef4444'})} geometry={boxGeo} position={[-0.2, 0.2, -0.2]} scale={[0.2, 0.2, 0.2]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#3b82f6'})} geometry={boxGeo} position={[0.2, 0.2, -0.2]} scale={[0.2, 0.2, 0.2]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#10b981'})} geometry={boxGeo} position={[-0.2, 0.2, 0.2]} scale={[0.2, 0.2, 0.2]} />
                  <mesh {...commonProps} material={new THREE.MeshStandardMaterial({color: '#f59e0b'})} geometry={boxGeo} position={[0.2, 0.2, 0.2]} scale={[0.2, 0.2, 0.2]} />
                </>
              </g>
            ).props.children;

          case BuildingType.Park:
            const treeCount = 1 + Math.floor(hash * 3);
            const positions = [[-0.2, -0.2], [0.2, 0.2], [-0.2, 0.2], [0.2, -0.2]];
            
            return (
              <group position={[0, -yOffset - 0.29, 0]}> {/* Adjust park base to sit exactly on top of ground tile */}
                <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
                    <planeGeometry args={[0.9, 0.9]} />
                    <meshStandardMaterial color="#86efac" />
                </mesh>
                
                {variant < 30 && (
                    <group position={[0,0.05,0]}>
                        <mesh material={new THREE.MeshStandardMaterial({color: '#cbd5e1'})} geometry={cylinderGeo} scale={[0.4, 0.1, 0.4]} castShadow receiveShadow />
                        <mesh material={new THREE.MeshStandardMaterial({color: '#3b82f6', roughness: 0.1})} geometry={cylinderGeo} position={[0, 0.06, 0]} scale={[0.3, 0.05, 0.3]} />
                    </group>
                )}

                {Array.from({length: treeCount}).map((_, i) => {
                    const pos = positions[i % positions.length];
                    const scale = 0.5 + getHash(x+i, y-i) * 0.5;
                    const treeColor = new THREE.Color("#166534").offsetHSL(0, 0, getHash(x,y+i)*0.2);
                    return (
                    <group key={i} position={[pos[0], 0, pos[1]]} scale={scale} rotation={[0, getHash(i,x)*Math.PI, 0]}>
                        <mesh castShadow receiveShadow material={new THREE.MeshStandardMaterial({ color: '#78350f' })} geometry={cylinderGeo} position={[0, 0.15, 0]} scale={[0.1, 0.3, 0.1]} />
                        <mesh castShadow receiveShadow material={new THREE.MeshStandardMaterial({ color: treeColor, flatShading: true })} geometry={coneGeo} position={[0, 0.4, 0]} scale={[0.4, 0.5, 0.4]} />
                        <mesh castShadow receiveShadow material={new THREE.MeshStandardMaterial({ color: treeColor, flatShading: true })} geometry={coneGeo} position={[0, 0.65, 0]} scale={[0.3, 0.4, 0.3]} />
                    </group>
                    )
                })}
              </group>
            );
          case BuildingType.Decorations:
            return (
              <group position={[0, -yOffset - 0.29, 0]}>
                <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.01, 0]}>
                  <planeGeometry args={[0.9, 0.9]} />
                  <meshStandardMaterial color="#a7f3d0" />
                </mesh>
                <mesh castShadow receiveShadow material={new THREE.MeshStandardMaterial({ color: '#fbbf24', metalness: 0.8, roughness: 0.2 })} geometry={cylinderGeo} position={[0, 0.3, 0]} scale={[0.3, 0.6, 0.3]} />
                <mesh castShadow receiveShadow material={new THREE.MeshStandardMaterial({ color: '#38bdf8' })} geometry={sphereGeo} position={[0, 0.7, 0]} scale={0.25} />
              </group>
            );
          case BuildingType.Road:
             return null;
          default:
            return null;
        }
      })()}
    </group>
  );
});

// --- 2. Dynamic Systems (Traffic, Citizens, Environment) ---

const carColors = ['#ef4444', '#3b82f6', '#eab308', '#ffffff', '#1f2937', '#f97316'];

const TrafficSystem = ({ grid }: { grid: Grid }) => {
  const roadTiles = useMemo(() => {
    const roads: {x: number, y: number}[] = [];
    grid.forEach(row => row.forEach(tile => {
      if (tile.buildingType === BuildingType.Road) roads.push({x: tile.x, y: tile.y});
    }));
    return roads;
  }, [grid]);

  const carCount = Math.min(roadTiles.length, 30);
  const carsRef = useRef<THREE.InstancedMesh>(null);
  const carsState = useRef<Float32Array>(new Float32Array(0)); 
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colors = useMemo(() => new Float32Array(0), []);

  useEffect(() => {
    if (roadTiles.length < 2) return;
    carsState.current = new Float32Array(carCount * 6);
    const newColors = new Float32Array(carCount * 3);

    for (let i = 0; i < carCount; i++) {
      const startNode = roadTiles[Math.floor(Math.random() * roadTiles.length)];
      carsState.current[i*6 + 0] = startNode.x;
      carsState.current[i*6 + 1] = startNode.y;
      carsState.current[i*6 + 2] = startNode.x;
      carsState.current[i*6 + 3] = startNode.y;
      carsState.current[i*6 + 4] = 1; // force pick new target
      carsState.current[i*6 + 5] = getRandomRange(0.01, 0.03); // speed

      const color = new THREE.Color(carColors[Math.floor(Math.random() * carColors.length)]);
      newColors[i*3] = color.r; newColors[i*3+1] = color.g; newColors[i*3+2] = color.b;
    }

    if (carsRef.current) {
        carsRef.current.instanceColor = new THREE.InstancedBufferAttribute(newColors, 3);
    }
  }, [roadTiles, carCount]);

  useFrame(() => {
    if (!carsRef.current || roadTiles.length < 2 || carsState.current.length === 0) return;

    for (let i = 0; i < carCount; i++) {
      const idx = i * 6;
      let curX = carsState.current[idx];
      let curY = carsState.current[idx+1];
      let tarX = carsState.current[idx+2];
      let tarY = carsState.current[idx+3];
      let progress = carsState.current[idx+4];
      const speed = carsState.current[idx+5];

      progress += speed;

      if (progress >= 1) {
        curX = tarX;
        curY = tarY;
        progress = 0;
        
        const neighbors = roadTiles.filter(t => 
          (Math.abs(t.x - curX) === 1 && t.y === curY) || 
          (Math.abs(t.y - curY) === 1 && t.x === curX)
        );

        if (neighbors.length > 0) {
            // Simple pathfinding: avoid going back immediately
            const valid = neighbors.length > 1 
                ? neighbors.filter(n => Math.abs(n.x - carsState.current[idx]) > 0.1 || Math.abs(n.y - carsState.current[idx+1]) > 0.1)
                : neighbors;
            
            const next = valid.length > 0 
                ? valid[Math.floor(Math.random() * valid.length)]
                : neighbors[0];
            
            tarX = next.x;
            tarY = next.y;
        } else {
            const rnd = roadTiles[Math.floor(Math.random() * roadTiles.length)];
            curX = rnd.x; curY = rnd.y; tarX = rnd.x; tarY = rnd.y;
        }
      }

      carsState.current[idx] = curX;
      carsState.current[idx+1] = curY;
      carsState.current[idx+2] = tarX;
      carsState.current[idx+3] = tarY;
      carsState.current[idx+4] = progress;

      // Interpolate position
      const gx = MathUtils.lerp(curX, tarX, progress);
      const gy = MathUtils.lerp(curY, tarY, progress);

      // Determine driving side offset
      const dx = tarX - curX;
      const dy = tarY - curY;
      const angle = Math.atan2(dy, dx);
      
      // Offset to right side relative to movement
      const offsetAmt = 0.15;
      // Normals: (-dy, dx)
      const len = Math.sqrt(dx*dx + dy*dy) || 1;
      const offX = (-dy/len) * offsetAmt;
      const offY = (dx/len) * offsetAmt;

      const [wx, _, wz] = gridToWorld(gx + offX, gy + offY);

      // Road surface is approx -0.3. Car height 0.15.
      dummy.position.set(wx, -0.3 + 0.075, wz);
      dummy.rotation.set(0, -angle, 0);
      // Car dimensions (Length(X), Height(Y), Width(Z) assuming 0 rotation aligns with X)
      dummy.scale.set(0.5, 0.15, 0.3); 
      
      dummy.updateMatrix();
      carsRef.current.setMatrixAt(i, dummy.matrix);
    }
    carsRef.current.instanceMatrix.needsUpdate = true;
  });

  if (roadTiles.length < 2) return null;

  return (
    <instancedMesh ref={carsRef} args={[boxGeo, undefined, carCount]} castShadow>
      <meshStandardMaterial roughness={0.5} metalness={0.3} />
    </instancedMesh>
  );
};

const clothesColors = ['#ef4444', '#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#ffffff'];

const PopulationSystem = ({ population, grid }: { population: number, grid: Grid }) => {
    const agentCount = Math.min(Math.floor(population / 2), 300); 
    const meshRef = useRef<THREE.InstancedMesh>(null);
    
    // Find tiles where people can walk (Roads, Parks, empty ground)
    const walkableTiles = useMemo(() => {
        const tiles: {x: number, y: number}[] = [];
        grid.forEach(row => row.forEach(tile => {
          if (tile.buildingType === BuildingType.Road || tile.buildingType === BuildingType.Park || tile.buildingType === BuildingType.None) {
            tiles.push({x: tile.x, y: tile.y});
          }
        }));
        return tiles;
    }, [grid]);
    
    const agentsState = useRef<Float32Array>(new Float32Array(0));
    const dummy = useMemo(() => new THREE.Object3D(), []);
    
    useEffect(() => {
        if (agentCount === 0 || walkableTiles.length === 0) return;
        agentsState.current = new Float32Array(agentCount * 6);
        const newColors = new Float32Array(agentCount * 3);

        for(let i=0; i<agentCount; i++) {
            const t = walkableTiles[Math.floor(Math.random() * walkableTiles.length)];
            // Spawn with random offset in tile
            const x = t.x + getRandomRange(-0.4, 0.4);
            const y = t.y + getRandomRange(-0.4, 0.4);

            agentsState.current[i*6+0] = x;
            agentsState.current[i*6+1] = y;
            
            // Initial target
            const tt = walkableTiles[Math.floor(Math.random() * walkableTiles.length)];
            agentsState.current[i*6+2] = tt.x + getRandomRange(-0.4, 0.4);
            agentsState.current[i*6+3] = tt.y + getRandomRange(-0.4, 0.4);
            
            agentsState.current[i*6+4] = getRandomRange(0.005, 0.015); // speed
            agentsState.current[i*6+5] = Math.random() * Math.PI * 2; // anim

            const c = new THREE.Color(clothesColors[Math.floor(Math.random() * clothesColors.length)]);
            newColors[i*3] = c.r; newColors[i*3+1] = c.g; newColors[i*3+2] = c.b;
        }

        if (meshRef.current) {
            meshRef.current.instanceColor = new THREE.InstancedBufferAttribute(newColors, 3);
        }
    }, [agentCount, walkableTiles]);

    useFrame((state) => {
        if (!meshRef.current || agentCount === 0 || agentsState.current.length === 0) return;
        const time = state.clock.elapsedTime;

        for(let i=0; i<agentCount; i++) {
            const idx = i*6;
            let x = agentsState.current[idx];
            let y = agentsState.current[idx+1];
            let tx = agentsState.current[idx+2];
            let ty = agentsState.current[idx+3];
            const speed = agentsState.current[idx+4];
            const animOffset = agentsState.current[idx+5];

            const dx = tx - x;
            const dy = ty - y;
            const dist = Math.sqrt(dx*dx + dy*dy);

            if (dist < 0.1) {
                // Pick new random target from walkable
                if (walkableTiles.length > 0) {
                    const tt = walkableTiles[Math.floor(Math.random() * walkableTiles.length)];
                    tx = tt.x + getRandomRange(-0.4, 0.4);
                    ty = tt.y + getRandomRange(-0.4, 0.4);
                    agentsState.current[idx+2] = tx;
                    agentsState.current[idx+3] = ty;
                }
            } else {
                x += (dx/dist) * speed;
                y += (dy/dist) * speed;
                agentsState.current[idx] = x;
                agentsState.current[idx+1] = y;
            }

            const [wx, _, wz] = gridToWorld(x, y);

            // Walking bounce
            const bounce = Math.abs(Math.sin(time * 10 + animOffset)) * 0.03;

            // Person dimensions
            const height = 0.2;
            const width = 0.08;
            // Ground level approx -0.3 to -0.4
            const groundY = -0.35; 

            dummy.position.set(wx, groundY + height/2 + bounce, wz);
            dummy.rotation.set(0, -Math.atan2(dy, dx), 0);
            dummy.scale.set(width, height, width);
            
            dummy.updateMatrix();
            meshRef.current.setMatrixAt(i, dummy.matrix);
        }
        meshRef.current.instanceMatrix.needsUpdate = true;
    });

    if (agentCount === 0) return null;

    return (
        <instancedMesh ref={meshRef} args={[boxGeo, undefined, agentCount]} castShadow>
            <meshStandardMaterial roughness={0.8} />
        </instancedMesh>
    )
};

// Clouds & Birds
const Cloud = ({ position, scale, speed, color = "white" }: { position: [number, number, number], scale: number, speed: number, color?: string }) => {
    const group = useRef<THREE.Group>(null);
    useFrame((state, delta) => {
        if (group.current) {
            group.current.position.x += speed * delta;
            if (group.current.position.x > GRID_SIZE * 1.5) group.current.position.x = -GRID_SIZE * 1.5;
        }
    });

    const bubbles = useMemo(() => Array.from({length: 5 + Math.random() * 5}).map(() => ({
        pos: [getRandomRange(-1,1), getRandomRange(-0.5, 0.5), getRandomRange(-1,1)] as [number, number, number],
        scale: getRandomRange(0.5, 1.2)
    })), []);

    return (
        <group ref={group} position={position} scale={scale}>
            {bubbles.map((b, i) => (
                <mesh key={i} geometry={sphereGeo} position={b.pos} scale={b.scale} castShadow>
                    <meshStandardMaterial color={color} flatShading opacity={0.9} transparent />
                </mesh>
            ))}
        </group>
    )
}

const Bird = ({ position, speed, offset }: { position: [number, number, number], speed: number, offset: number }) => {
    const ref = useRef<THREE.Group>(null);
    useFrame((state) => {
        if(ref.current) {
            const time = state.clock.elapsedTime + offset;
            ref.current.position.x = position[0] + Math.sin(time * speed) * GRID_SIZE;
            ref.current.position.z = position[1] + Math.cos(time * speed) * GRID_SIZE/2;
            ref.current.rotation.y = -time * speed + Math.PI;
            ref.current.scale.y = 1 + Math.sin(time * 15) * 0.3;
        }
    });

    return (
        <group ref={ref} position={[position[0], position[2], position[1]]}>
            <mesh geometry={boxGeo} scale={[0.2, 0.05, 0.05]} position={[0.1,0,0]} rotation={[0, Math.PI/4, 0]}><meshBasicMaterial color="#333" /></mesh>
            <mesh geometry={boxGeo} scale={[0.2, 0.05, 0.05]} position={[-0.1,0,0]} rotation={[0, -Math.PI/4, 0]}><meshBasicMaterial color="#333" /></mesh>
        </group>
    )
}

const EnvironmentEffects = ({ weather }: { weather: WeatherType }) => {
    const cloudColor = useMemo(() => {
        switch (weather) {
            case WeatherType.Rainy: return "#9ca3af"; // light-grey
            case WeatherType.Snowy: return "#e5e7eb"; // soft-white grey
            case WeatherType.Stormy: return "#4b5563"; // dark grey
            case WeatherType.Sunny:
            default: return "#ffffff";
        }
    }, [weather]);

    return (
        <group raycast={() => null}>
             {/* Clouds */}
            <Cloud position={[-12, 8, 4]} scale={1.5} speed={0.3} color={cloudColor} />
            <Cloud position={[5, 9, -8]} scale={1.2} speed={0.5} color={cloudColor} />
            <Cloud position={[15, 7, 10]} scale={1.8} speed={0.2} color={cloudColor} />
            
            {/* Birds - only fly in clear/gentle weather */}
            {weather !== WeatherType.Stormy && weather !== WeatherType.Snowy && (
                <group position={[0, 0, 0]} scale={0.8}>
                    <Bird position={[0, 0, 10]} speed={0.6} offset={0} />
                    <Bird position={[0, 0, 10]} speed={0.6} offset={1.2} />
                    <Bird position={[0, 0, 10]} speed={0.6} offset={2.5} />
                </group>
            )}

            {/* Water */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.6, 0]} receiveShadow>
                <planeGeometry args={[GRID_SIZE * 4, GRID_SIZE * 4]} />
                <meshStandardMaterial 
                  color={weather === WeatherType.Stormy ? "#1e3a8a" : weather === WeatherType.Rainy ? "#2563eb" : "#3b82f6"} 
                  roughness={weather === WeatherType.Stormy ? 0.6 : weather === WeatherType.Rainy ? 0.35 : 0.1} 
                  metalness={0.5} 
                  opacity={0.8} 
                  transparent 
                />
            </mesh>
        </group>
    )
};

// Stormy lightning flashes
const StormyLightning = ({ active }: { active: boolean }) => {
  const [intensity, setIntensity] = useState(0);
  const nextFlash = useRef(0);

  useFrame((state) => {
    if (!active) {
      if (intensity !== 0) setIntensity(0);
      return;
    }

    const time = state.clock.getElapsedTime();
    if (time > nextFlash.current) {
      // Trigger a dramatic double flash
      setIntensity(2.5);
      setTimeout(() => setIntensity(0), 80);
      setTimeout(() => setIntensity(2.0), 180);
      setTimeout(() => setIntensity(0), 300);
      
      // Schedule next flash in 8 to 16 seconds
      nextFlash.current = time + 8 + Math.random() * 8;
    }
  });

  if (!active || intensity === 0) return null;

  return <ambientLight intensity={intensity} color="#ffffff" />;
};

// Weather particle system (Rain & Snow)
const WeatherParticles = ({ weather }: { weather: WeatherType }) => {
  const pointsRef = useRef<THREE.Points>(null);
  
  // Decide particle count based on weather intensity
  const particleCount = useMemo(() => {
    switch (weather) {
      case WeatherType.Stormy: return 800;
      case WeatherType.Rainy: return 500;
      case WeatherType.Snowy: return 450;
      default: return 0;
    }
  }, [weather]);

  // Pre-generate randomized starting coordinates and speeds
  const [positions, velocities] = useMemo(() => {
    const pos = new Float32Array(800 * 3);
    const vel = new Float32Array(800);
    for (let i = 0; i < 800; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;     // X
      pos[i * 3 + 1] = Math.random() * 15;         // Y
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30; // Z
      vel[i] = Math.random() * 0.12 + 0.08;        // Gravity velocity
    }
    return [pos, vel];
  }, []);

  useFrame((state, delta) => {
    if (!pointsRef.current || particleCount === 0) return;
    const geo = pointsRef.current.geometry;
    const positionsAttr = geo.attributes.position as THREE.BufferAttribute;
    
    // Scale animations with delta to keep them smooth independent of framerate
    const frameScale = Math.min(delta * 60, 2.0);

    for (let i = 0; i < particleCount; i++) {
      let y = positionsAttr.getY(i);
      let x = positionsAttr.getX(i);
      let z = positionsAttr.getZ(i);

      // Downward velocity modified by weather type (Rain falls fast, Storm stormy fast, Snow floats/drifts)
      const speed = velocities[i] * (weather === WeatherType.Stormy ? 1.8 : weather === WeatherType.Snowy ? 0.3 : 1.1) * frameScale;
      y -= speed;

      // Wind drift
      if (weather === WeatherType.Stormy) {
        x -= 0.1 * frameScale; // Storm wind blows left
      } else if (weather === WeatherType.Snowy) {
        // Snow has a gentle sine sway
        x += Math.sin(state.clock.elapsedTime + i) * 0.015 * frameScale;
      }

      // Reset to top when hit lower bounds (ground/water)
      if (y < -0.5) {
        y = 15;
        x = (Math.random() - 0.5) * 30;
        z = (Math.random() - 0.5) * 30;
      }

      positionsAttr.setX(i, x);
      positionsAttr.setY(i, y);
      positionsAttr.setZ(i, z);
    }
    positionsAttr.needsUpdate = true;
  });

  if (particleCount === 0) return null;

  const isSnow = weather === WeatherType.Snowy;
  const color = isSnow ? "#ffffff" : "#a5f3fc";
  const size = isSnow ? 0.18 : 0.09;

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        color={color}
        size={size}
        transparent
        opacity={isSnow ? 0.85 : 0.65}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};


// --- 3. Main Map Component ---

const RoadMarkings = React.memo(({ x, y, grid, yOffset }: { x: number; y: number; grid: Grid; yOffset: number }) => {
  const lineMaterial = useMemo(() => new THREE.MeshStandardMaterial({ color: '#fbbf24' }), []);
  const lineGeo = useMemo(() => new THREE.PlaneGeometry(0.1, 0.5), []);

  const hasUp = y > 0 && grid[y - 1][x].buildingType === BuildingType.Road;
  const hasDown = y < GRID_SIZE - 1 && grid[y + 1][x].buildingType === BuildingType.Road;
  const hasLeft = x > 0 && grid[y][x - 1].buildingType === BuildingType.Road;
  const hasRight = x < GRID_SIZE - 1 && grid[y][x + 1].buildingType === BuildingType.Road;

  const connections = [hasUp, hasDown, hasLeft, hasRight].filter(Boolean).length;
  
  // Isolated road piece: draw a default line
  if (connections === 0) {
    return (
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, yOffset, 0]} geometry={lineGeo} material={lineMaterial} />
    );
  }

  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, yOffset, 0]}>
      {/* Center point for junctions to fill the gap, lifted slightly to avoid z-fighting */}
      {(hasUp || hasDown) && (hasLeft || hasRight) && (
        <mesh position={[0, 0, 0.005]} material={lineMaterial}>
           <planeGeometry args={[0.12, 0.12]} />
        </mesh>
      )}

      {hasUp && <mesh position={[0, 0.25, 0]} geometry={lineGeo} material={lineMaterial} />}
      {hasDown && <mesh position={[0, -0.25, 0]} geometry={lineGeo} material={lineMaterial} />}
      {hasLeft && <mesh position={[-0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]} geometry={lineGeo} material={lineMaterial} />}
      {hasRight && <mesh position={[0.25, 0, 0]} rotation={[0, 0, Math.PI / 2]} geometry={lineGeo} material={lineMaterial} />}
    </group>
  );
});

interface GroundTileProps {
    type: BuildingType;
    x: number;
    y: number;
    grid: Grid;
    onHover: (x: number, y: number) => void;
    onLeave: () => void;
    onClick: (x: number, y: number) => void;
}

// Ground Tile: Handles pointer events and forms base terrain
const GroundTile = React.memo(({ type, x, y, grid, onHover, onLeave, onClick }: GroundTileProps) => {
  const [wx, _, wz] = gridToWorld(x, y);
  
  let color = '#10b981';
  // Base level for tiles, slightly varying
  let topY = -0.3; 
  let thickness = 0.5;
  
  if (type === BuildingType.None) {
    const noise = getHash(x, y);
    color = noise > 0.7 ? '#059669' : noise > 0.3 ? '#10b981' : '#34d399';
    topY = -0.3 - noise * 0.1; // Slight height variation for grass
  } else if (type === BuildingType.Road) {
    color = '#374151';
    topY = -0.29; // slightly higher
  } else {
    color = '#d1d5db'; // concrete base
    topY = -0.28;
  }

  const centerY = topY - thickness/2;

  return (
    <mesh 
        position={[wx, centerY, wz]} 
        receiveShadow castShadow
        onPointerEnter={(e) => { e.stopPropagation(); onHover(x, y); }}
        onPointerOut={(e) => { e.stopPropagation(); onLeave(); }}
        onPointerDown={(e) => {
            e.stopPropagation();
            if (e.button === 0) onClick(x, y);
        }}
    >
      <boxGeometry args={[1, thickness, 1]} />
      <meshStandardMaterial color={color} flatShading roughness={1} />
      {type === BuildingType.Road && <RoadMarkings x={x} y={y} grid={grid} yOffset={thickness / 2 + 0.001} />}
    </mesh>
  );
});

// Selection/Hover Cursor
const Cursor = ({ x, y, color }: { x: number, y: number, color: string }) => {
  const [wx, _, wz] = gridToWorld(x, y);
  return (
    <mesh position={[wx, -0.25, wz]} rotation={[-Math.PI / 2, 0, 0]} raycast={() => null}>
      <planeGeometry args={[1, 1]} />
      <meshBasicMaterial color={color} transparent opacity={0.4} side={THREE.DoubleSide} depthTest={false} />
      <Outlines thickness={0.05} color="white" />
    </mesh>
  );
};


// Camera Controller and Chunk Streaming Engine
const CameraControllerAndChunkStreamer = ({ onUpdateActiveChunks }: { onUpdateActiveChunks: (keys: Set<string>) => void }) => {
  const { controls, camera } = useThree();
  const lastTarget = useRef<THREE.Vector3>(new THREE.Vector3());

  useEffect(() => {
    if (!controls) return;
    const handleFocusCamera = (data: { tileX: number; tileY: number }) => {
      const mapControls = controls as any;
      // gridToWorld translation: x - 50, y - 50 (WORLD_OFFSET is 50)
      const targetX = data.tileX - 50;
      const targetZ = data.tileY - 50;
      
      mapControls.target.set(targetX, mapControls.target.y || 0, targetZ);
      camera.position.set(targetX + 15, camera.position.y || 10, targetZ + 15);
      mapControls.update();

      // Trigger chunk streaming update at new camera center
      const activeKeys = chunkManager.getActiveChunkKeys(targetX, targetZ, 3);
      onUpdateActiveChunks(activeKeys);
    };

    const unsub = eventBus.on('FOCUS_CAMERA', handleFocusCamera);
    return () => unsub();
  }, [controls, camera, onUpdateActiveChunks]);

  useFrame(() => {
    if (controls) {
      const mapControls = controls as any;
      const target = mapControls.target as THREE.Vector3;
      if (target && target.distanceToSquared(lastTarget.current) > 0.5) {
        lastTarget.current.copy(target);
        const activeKeys = chunkManager.getActiveChunkKeys(target.x, target.z, 3);
        onUpdateActiveChunks(activeKeys);
      }
    }
  });

  return null;
};

interface IsoMapProps {
  grid: Grid;
  onTileClick: (x: number, y: number) => void;
  hoveredTool: BuildingType;
  population: number;
  weather: WeatherType;
}

const IsoMap: React.FC<IsoMapProps> = ({ grid, onTileClick, hoveredTool, population, weather }) => {
  const [hoveredTile, setHoveredTile] = useState<{x: number, y: number} | null>(null);
  const [activeChunkKeys, setActiveChunkKeys] = useState<Set<string>>(() => chunkManager.getActiveChunkKeys(0, 0, 3));
  const [remoteCursors, setRemoteCursors] = useState<PlayerPresence[]>([]);

  useEffect(() => {
    const updateCursors = (data: PlayerPresence[]) => setRemoteCursors(data);
    eventBus.on('PRESENCES_UPDATED', updateCursors);
    return () => {
      // Cleanup handled implicitly, or add off if needed
    };
  }, []);

  // Throttle counter for network
  const throttleRef = useRef(0);

  const handleHover = useCallback((x: number, y: number) => {
    setHoveredTile({ x, y });

    const now = performance.now();
    if (now - throttleRef.current > 100) {
      throttleRef.current = now;
      const myProfile = authService.getCurrentProfile();
      if (myProfile) {
        presenceService.broadcastMyPresence(myProfile.name, x, y, BuildingType[hoveredTool] || 'None');
      }
    }
  }, [hoveredTool]);

  const handleLeave = useCallback(() => {
    setHoveredTile(null);
  }, []);

  // Weather-specific lighting parameters
  const { ambientColor, ambientIntensity, dirColor, dirIntensity } = useMemo(() => {
    switch (weather) {
      case WeatherType.Rainy:
        return {
          ambientColor: "#8ca6cf",
          ambientIntensity: 0.45,
          dirColor: "#9ab1cf",
          dirIntensity: 1.1
        };
      case WeatherType.Snowy:
        return {
          ambientColor: "#d0e0ff",
          ambientIntensity: 0.55,
          dirColor: "#f0f8ff",
          dirIntensity: 1.4
        };
      case WeatherType.Stormy:
        return {
          ambientColor: "#304055",
          ambientIntensity: 0.3,
          dirColor: "#405570",
          dirIntensity: 0.6
        };
      case WeatherType.Sunny:
      default:
        return {
          ambientColor: "#cceeff",
          ambientIntensity: 0.6,
          dirColor: "#fffbeb",
          dirIntensity: 2.2
        };
    }
  }, [weather]);

  // Preview Logic
  const showPreview = hoveredTile && grid[hoveredTile.y][hoveredTile.x].buildingType === BuildingType.None && hoveredTool !== BuildingType.None;
  const previewColor = showPreview ? BUILDINGS[hoveredTool].color : 'white';
  const isBulldoze = hoveredTool === BuildingType.None;
  
  const previewPos = hoveredTile ? gridToWorld(hoveredTile.x, hoveredTile.y) : [0,0,0];

  return (
    <div className={`absolute inset-0 transition-colors duration-1000 touch-none ${
      weather === WeatherType.Sunny ? 'bg-sky-900' :
      weather === WeatherType.Rainy ? 'bg-slate-800' :
      weather === WeatherType.Snowy ? 'bg-zinc-900' : 'bg-slate-950'
    }`}>
      <Canvas shadows dpr={[1, 1.5]} gl={{ antialias: true }}>
        <OrthographicCamera makeDefault zoom={45} position={[20, 20, 20]} near={-100} far={200} />
        
        <MapControls 
          enableRotate={true}
          enableZoom={true}
          minZoom={10}
          maxZoom={150}
          maxPolarAngle={Math.PI / 2.2}
          minPolarAngle={0.1}
          target={[0,-0.5,0]}
        />

        <CameraControllerAndChunkStreamer onUpdateActiveChunks={setActiveChunkKeys} />

        <ambientLight intensity={ambientIntensity} color={ambientColor} />
        <directionalLight
          castShadow
          position={[15, 20, 10]}
          intensity={dirIntensity}
          color={dirColor}
          shadow-mapSize={[2048, 2048]}
          shadow-camera-left={-15} shadow-camera-right={15}
          shadow-camera-top={15} shadow-camera-bottom={-15}
        >
        </directionalLight>
        <Environment preset="city" />

        <EnvironmentEffects weather={weather} />
        
        <StormyLightning active={weather === WeatherType.Stormy} />
        <WeatherParticles weather={weather} />

        <group>
          {grid.map((row, y) =>
            row.map((tile, x) => {
              const chunkX = Math.floor(x / 10);
              const chunkY = Math.floor(y / 10);
              const chunkKey = `chunk_${chunkX}_${chunkY}`;
              if (!activeChunkKeys.has(chunkKey)) return null;

              // Calculate world position once per tile
              const [wx, _, wz] = gridToWorld(x, y);
              
              return (
              <React.Fragment key={`${x}-${y}`}>
                <GroundTile 
                    type={tile.buildingType} 
                    x={x} y={y} 
                    grid={grid}
                    onHover={handleHover}
                    onLeave={handleLeave}
                    onClick={onTileClick}
                />
                
                {/* Building visual - apply world position to group to align with ground tile */}
                <group position={[wx, 0, wz]} raycast={() => null}>
                    {tile.buildingType !== BuildingType.None && tile.buildingType !== BuildingType.Road && (
                      <ProceduralBuilding 
                        type={tile.buildingType} 
                        baseColor={BUILDINGS[tile.buildingType].color} 
                        x={x} y={y} 
                      />
                    )}
                </group>
              </React.Fragment>
            )})
          )}

          {/* Visual Elements - disable pointer events */}
          <group raycast={() => null}>
            <TrafficSystem grid={grid} />
            <PopulationSystem population={population} grid={grid} />

            {/* Placement Preview */}
            {showPreview && hoveredTile && (
              <group position={[previewPos[0], 0, previewPos[2]]}>
                <Float speed={3} rotationIntensity={0} floatIntensity={0.1} floatingRange={[0, 0.1]}>
                  <ProceduralBuilding 
                    type={hoveredTool} 
                    baseColor={previewColor} 
                    x={hoveredTile.x} 
                    y={hoveredTile.y} 
                    transparent 
                    opacity={0.7} 
                  />
                </Float>
              </group>
            )}

            {/* Highlight */}
            {hoveredTile && (
              <Cursor 
                x={hoveredTile.x} 
                y={hoveredTile.y} 
                color={isBulldoze ? '#ef4444' : (showPreview ? '#ffffff' : '#000000')} 
              />
            )}

            {/* Remote Cursors (Multiplayer) */}
            {remoteCursors.map(cursor => {
              const [wx, _, wz] = gridToWorld(cursor.cursorX, cursor.cursorY);
              return (
                <group key={cursor.id} position={[wx, 0.5, wz]}>
                  <Html center zIndexRange={[100, 0]} pointerEvents="none">
                    <div className="flex flex-col items-center justify-center pointer-events-none drop-shadow-2xl opacity-90 transition-all">
                      <div className="w-12 h-6 border-2 border-emerald-400 bg-emerald-400/30 rounded shadow-[0_0_15px_rgba(52,211,153,0.8)] -rotate-45 skew-x-[20deg] skew-y-[20deg]" />
                      <div className="mt-2 bg-slate-900 border border-emerald-500 text-emerald-300 text-[10px] font-bold px-2 py-0.5 rounded shadow-lg">
                        {cursor.name} <span className="text-slate-400 font-normal">({cursor.activeTool})</span>
                      </div>
                    </div>
                  </Html>
                </group>
              );
            })}
          </group>
        </group>
        
        <SoftShadows size={10} samples={8} />
      </Canvas>
    </div>
  );
};

export default IsoMap;