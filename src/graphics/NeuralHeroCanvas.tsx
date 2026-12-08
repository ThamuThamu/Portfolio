import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface NeuralHeroCanvasProps {
  paused: boolean;
  mouseOffset: { x: number; y: number };
}

interface NodePoint {
  position: THREE.Vector3;
  isCyan: boolean;
  scale: number;
}

interface EdgeSegment {
  start: THREE.Vector3;
  end: THREE.Vector3;
  speed: number;
  phase: number;
  isCyan: boolean;
}

function NeuralNetworkScene({
  paused,
  mouseOffset,
  nodeCount,
}: {
  paused: boolean;
  mouseOffset: { x: number; y: number };
  nodeCount: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const pulseMeshRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);

  const { nodes, edges, linePositions, lineColors } = useMemo(() => {
    const generatedNodes: NodePoint[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < nodeCount; i += 1) {
      const y = 1 - (i / (nodeCount - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      // Cohesive dual-shell spherical core kept comfortably within camera bounds
      const isInner = i % 4 === 0;
      const shellRadius = isInner ? 0.82 : 1.38 + (i % 3) * 0.06;
      const x = Math.cos(theta) * radiusAtY * shellRadius;
      const z = Math.sin(theta) * radiusAtY * shellRadius;

      generatedNodes.push({
        position: new THREE.Vector3(x, y * shellRadius, z),
        isCyan: i % 3 !== 0,
        scale: isInner ? 0.056 : 0.042,
      });
    }

    const generatedEdges: EdgeSegment[] = [];
    const maxDist = 1.16;
    for (let i = 0; i < generatedNodes.length; i += 1) {
      for (let j = i + 1; j < generatedNodes.length; j += 1) {
        const dist = generatedNodes[i].position.distanceTo(generatedNodes[j].position);
        if (dist < maxDist && generatedEdges.length < 115) {
          generatedEdges.push({
            start: generatedNodes[i].position,
            end: generatedNodes[j].position,
            speed: 0.24 + ((i + j) % 5) * 0.05,
            phase: (i * 0.37 + j * 0.19) % 1,
            isCyan: (i + j) % 2 === 0,
          });
        }
      }
    }

    const positions = new Float32Array(generatedEdges.length * 6);
    const colors = new Float32Array(generatedEdges.length * 6);
    const cyan = new THREE.Color('#22D3EE');
    const violet = new THREE.Color('#8B5CF6');

    generatedEdges.forEach((edge, idx) => {
      const base = idx * 6;
      positions[base] = edge.start.x;
      positions[base + 1] = edge.start.y;
      positions[base + 2] = edge.start.z;
      positions[base + 3] = edge.end.x;
      positions[base + 4] = edge.end.y;
      positions[base + 5] = edge.end.z;

      const c = edge.isCyan ? cyan : violet;
      colors[base] = c.r;
      colors[base + 1] = c.g;
      colors[base + 2] = c.b;
      colors[base + 3] = c.r;
      colors[base + 4] = c.g;
      colors[base + 5] = c.b;
    });

    return {
      nodes: generatedNodes,
      edges: generatedEdges,
      linePositions: positions,
      lineColors: colors,
    };
  }, [nodeCount]);

  const pulseEdges = useMemo(() => edges.slice(0, 20), [edges]);

  useFrame((state, delta) => {
    if (paused || !groupRef.current) return;

    const clampedDelta = Math.min(delta, 0.05);
    groupRef.current.rotation.y += clampedDelta * 0.14;

    const targetX = mouseOffset.y * 0.22;
    const targetZ = -mouseOffset.x * 0.16;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetX,
      0.06
    );
    groupRef.current.rotation.z = THREE.MathUtils.lerp(
      groupRef.current.rotation.z,
      targetZ,
      0.06
    );

    if (pulseMeshRef.current) {
      const elapsed = state.clock.getElapsedTime();
      pulseEdges.forEach((edge, idx) => {
        const t = (elapsed * edge.speed + edge.phase) % 1;
        dummy.position.lerpVectors(edge.start, edge.end, t);
        const pulseScale = 0.022 + Math.sin(t * Math.PI) * 0.016;
        dummy.scale.setScalar(pulseScale);
        dummy.updateMatrix();
        pulseMeshRef.current!.setMatrixAt(idx, dummy.matrix);
      });
      pulseMeshRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Inner glowing intelligence core */}
      <mesh>
        <sphereGeometry args={[0.26, 20, 20]} />
        <meshStandardMaterial
          color="#22D3EE"
          emissive="#22D3EE"
          emissiveIntensity={0.65}
          transparent
          opacity={0.38}
          roughness={0.2}
        />
      </mesh>

      {/* Outer core wireframe shell */}
      <mesh>
        <icosahedronGeometry args={[0.46, 1]} />
        <meshStandardMaterial
          color="#8B5CF6"
          emissive="#8B5CF6"
          emissiveIntensity={0.4}
          wireframe
          transparent
          opacity={0.42}
        />
      </mesh>

      {/* Neural connections */}
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          <bufferAttribute attach="attributes-color" args={[lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.32}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>

      {/* Neural nodes with subtle halo */}
      {nodes.map((node, idx) => (
        <group key={idx} position={node.position}>
          <mesh>
            <sphereGeometry args={[node.scale, 12, 12]} />
            <meshStandardMaterial
              color={node.isCyan ? '#22D3EE' : '#8B5CF6'}
              emissive={node.isCyan ? '#22D3EE' : '#8B5CF6'}
              emissiveIntensity={0.95}
              roughness={0.2}
            />
          </mesh>
          <mesh>
            <sphereGeometry args={[node.scale * 1.9, 10, 10]} />
            <meshBasicMaterial
              color={node.isCyan ? '#22D3EE' : '#8B5CF6'}
              transparent
              opacity={0.14}
              blending={THREE.AdditiveBlending}
              depthWrite={false}
            />
          </mesh>
        </group>
      ))}

      {/* Subtle flowing signal pulses along edges */}
      <instancedMesh
        ref={pulseMeshRef}
        args={[undefined, undefined, pulseEdges.length]}
      >
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial
          color="#E0F2FE"
          transparent
          opacity={0.92}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </instancedMesh>
    </group>
  );
}

export function NeuralHeroCanvas({ paused, mouseOffset }: NeuralHeroCanvasProps) {
  const nodeCount = useMemo(() => {
    if (typeof window === 'undefined') return 36;
    const lowCores =
      typeof navigator !== 'undefined' &&
      navigator.hardwareConcurrency !== undefined &&
      navigator.hardwareConcurrency <= 4;
    const smallViewport = window.innerWidth < 768;
    return lowCores || smallViewport ? 28 : 40;
  }, []);

  useEffect(() => {
    return () => {
      // Canvas unmounts cleanly via R3F
    };
  }, []);

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 5.4], fov: 40 }}
      frameloop={paused ? 'demand' : 'always'}
      gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
      className="h-full w-full"
    >
      <ambientLight intensity={0.45} />
      <pointLight position={[4, 3, 4]} intensity={1.25} color="#22D3EE" />
      <pointLight position={[-4, -3, -2]} intensity={1.05} color="#8B5CF6" />
      <NeuralNetworkScene
        paused={paused}
        mouseOffset={mouseOffset}
        nodeCount={nodeCount}
      />
    </Canvas>
  );
}

export default NeuralHeroCanvas;
