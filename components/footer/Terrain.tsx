"use client"

import { useFrame, useThree } from "@react-three/fiber"
import { useMemo, type RefObject } from "react"
import { BufferGeometry, DoubleSide, PlaneGeometry } from "three"

import { SceneCanvas } from "@/components/scene/SceneCanvas"
import { useScenePointer } from "@/components/scene/useScenePointer"

type TerrainProps = { stage: RefObject<HTMLDivElement | null> }

function hill(x: number, y: number) {
  return Math.exp(-(x * x + y * y))
}

// One indexed surface for depth and one for the contour lines, sharing the same vertices.
function makeTerrain(cols: number, rows: number) {
  const surface = new PlaneGeometry(1, 1, cols, rows)
  const vertices = surface.attributes.position
  const heights = new Float32Array(vertices.count)
  const edges: number[] = []
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i)
    const y = vertices.getY(i)
    heights[i] =
      0.52 * hill((x + 0.32) * 7, (y - 0.1) * 4) +
      0.38 * hill((x + 0.12) * 11, (y + 0.18) * 5) +
      0.69 * hill((x - 0.22) * 8, (y - 0.14) * 5) +
      0.38 * hill((x - 0.43) * 10, (y + 0.08) * 4) +
      0.05 * Math.sin(39 * x + 8 * y) +
      0.04 * Math.sin(17 * x - 16 * y)
    if (i % (cols + 1) !== 0) edges.push(i - 1, i)
    if (i > cols && (i % (cols + 1)) % 2 === 0) edges.push(i - cols - 1, i)
  }
  const lines = new BufferGeometry()
  lines.setAttribute("position", vertices)
  lines.setIndex(edges)
  return { surface, lines, vertices, heights }
}

function Mountains({ stage }: TerrainProps) {
  const pointer = useScenePointer(stage)
  const size = useThree((state) => state.size)
  const narrow = size.width < 620
  const { surface, lines, vertices, heights } = useMemo(
    () => makeTerrain(narrow ? 64 : 144, narrow ? 18 : 28),
    [narrow]
  )
  useFrame(() => {
    const { x, y, z } = pointer.current
    for (let i = 0; i < vertices.count; i++) {
      const distance = (vertices.getX(i) - x) * 9
      const depth = (vertices.getY(i) + y * 0.65) * 4
      vertices.setZ(i, heights[i] + 0.32 * z * hill(distance, depth))
    }
    // oxlint-disable-next-line react/immutability -- notify Three.js after writing the GPU buffer
    vertices.needsUpdate = true
  })
  return (
    <group
      rotation-x={-1.17}
      position-y={-size.height * 0.34}
      scale={[size.width, size.height * 1.65, size.height]}
    >
      <mesh geometry={surface}>
        <meshBasicMaterial
          colorWrite={false}
          side={DoubleSide}
          polygonOffset
          polygonOffsetFactor={1}
          polygonOffsetUnits={1}
        />
      </mesh>
      <lineSegments geometry={lines} renderOrder={1}>
        <lineBasicMaterial color="#368bfb" />
      </lineSegments>
    </group>
  )
}

export default function Terrain({ stage }: TerrainProps) {
  return (
    <SceneCanvas>
      <Mountains stage={stage} />
    </SceneCanvas>
  )
}
