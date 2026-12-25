"use client"

import { RoundedBox, useTexture } from "@react-three/drei"
import { useFrame, useThree } from "@react-three/fiber"
import { useRef, type RefObject } from "react"
import { Group, MathUtils, Shape, SRGBColorSpace } from "three"

import { SceneCanvas } from "@/components/scene/SceneCanvas"
import { useScenePointer } from "@/components/scene/useScenePointer"
import type { StackKind } from "./StackCard"

type SceneProps = {
  kind: StackKind
  active: number
  card: RefObject<HTMLElement | null>
}

// A phone needs a wider corner radius than its thickness allows on a rounded box.
const body = new Shape()
  .moveTo(-0.62, -1.84)
  .lineTo(0.62, -1.84)
  .absarc(0.62, -1.59, 0.25, -Math.PI / 2, 0, false)
  .absarc(0.62, 1.59, 0.25, 0, Math.PI / 2, false)
  .absarc(-0.62, 1.59, 0.25, Math.PI / 2, Math.PI, false)
  .absarc(-0.62, -1.59, 0.25, Math.PI, 1.5 * Math.PI, false)

const shell = {
  depth: 0.1,
  bevelThickness: 0.05,
  bevelSize: 0.06,
  bevelSegments: 4,
}

function Mobile({ layer }: { layer: number }) {
  return (
    <>
      <mesh position-z={-0.05}>
        <extrudeGeometry args={[body, shell]} />
        <meshStandardMaterial
          color={layer === 1 ? "#1876ff" : "#888992"}
          metalness={0.38}
          roughness={0.32}
        />
      </mesh>
      <mesh position-z={0.102}>
        <shapeGeometry args={[body]} />
        <meshStandardMaterial color={layer === 1 ? "#033dce" : "#0b0c14"} />
      </mesh>
      {layer === 2 && (
        <>
          <Face kind="mobile" width={1.65} height={3.51} z={0.105} />
          {[-0.06, 0.41, 1.03].map((y) => (
            <RoundedBox
              key={y}
              args={[0.055, 0.33, 0.07]}
              radius={0.02}
              position={[0.93, y, 0]}
            >
              <meshStandardMaterial color="#414450" />
            </RoundedBox>
          ))}
        </>
      )}
    </>
  )
}

function Browser({ layer }: { layer: number }) {
  return (
    <>
      <RoundedBox args={[3.14, 2.32, 0.106]} radius={0.05}>
        <meshStandardMaterial color={layer === 1 ? "#096fff" : "#666977"} />
      </RoundedBox>
      {layer === 2 ? (
        <Face kind="web" width={3.1} height={2.28} z={0.055} />
      ) : (
        <RoundedBox args={[3.05, 2.22, 0.04]} radius={0.019} position-z={0.044}>
          <meshStandardMaterial color={layer === 1 ? "#0545b3" : "#242635"} />
        </RoundedBox>
      )}
    </>
  )
}

function Server({ layer }: { layer: number }) {
  return (
    <>
      <RoundedBox args={[2.46, 2.46, 0.42]} radius={0.095}>
        <meshStandardMaterial
          color="#40424c"
          roughness={0.5}
          metalness={0.32}
        />
      </RoundedBox>
      {layer === 2 ? (
        <Face kind="backend" width={2.35} height={2.35} z={0.212} />
      ) : (
        <RoundedBox args={[2.24, 2.24, 0.06]} radius={0.029} position-z={0.21}>
          <meshBasicMaterial color="#0573ff" />
        </RoundedBox>
      )}
      <mesh position={[-0.51, -1.232, 0]}>
        <boxGeometry args={[0.94, 0.012, 0.065]} />
        <meshBasicMaterial color="#0a0c15" />
      </mesh>
      {[0.6, 0.82].map((x) => (
        <mesh key={x} position={[x, -1.23, 0]} rotation-x={Math.PI / 2}>
          <circleGeometry args={[0.049, 16]} />
          <meshBasicMaterial color={x === 0.6 ? "#008cff" : "#b8e6ff"} />
        </mesh>
      ))}
    </>
  )
}

// Keep fine screen details in one texture per model.
function Face({
  kind,
  width,
  height,
  z,
}: {
  kind: StackKind
  width: number
  height: number
  z: number
}) {
  const map = useTexture(`/stack/${kind}.svg`, (texture) => {
    texture.colorSpace = SRGBColorSpace
    texture.anisotropy = 4
  })
  return (
    <mesh position-z={z}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial map={map} alphaTest={0.5} />
    </mesh>
  )
}

const models = {
  mobile: {
    Layer: Mobile,
    angle: [-0.81, 0, -0.62],
    gap: 0.48,
    width: 4.6,
    height: 4.72,
  },
  web: {
    Layer: Browser,
    angle: [-0.34, -0.47, 0.015],
    gap: 0.76,
    width: 4.38,
    height: 4.15,
  },
  backend: {
    Layer: Server,
    angle: [-1.02, 0, -0.65],
    gap: 0.63,
    width: 4.5,
    height: 4.18,
  },
}

function Model({ kind, active, card }: SceneProps) {
  const { Layer, angle, gap, width, height } = models[kind]
  const group = useRef<Group>(null)
  const pointer = useScenePointer(card)
  const { size, invalidate } = useThree()

  useFrame((_, delta) => {
    const root = group.current
    if (!root) return
    let moving = false
    function follow(from: number, to: number) {
      if (Math.abs(from - to) < 0.001) return to
      moving = true
      return MathUtils.damp(from, to, 9, Math.min(delta, 0.05))
    }
    const { x, y, z } = pointer.current
    root.rotation.x = follow(root.rotation.x, angle[0] + y * 0.28)
    root.rotation.y = follow(root.rotation.y, angle[1] + x * 0.57)
    root.children.forEach((layer, index) => {
      const separation = active === 2 - index ? 0.14 : 0
      layer.position.z = follow(
        layer.position.z,
        (index - 1) * (gap + z * 0.16) + separation
      )
      layer.rotation.z = follow(
        layer.rotation.z,
        angle[2] + active * 0.085 + (index - 1) * x * 0.15
      )
    })
    if (moving) invalidate()
  })

  return (
    <group
      ref={group}
      rotation={[angle[0], angle[1], 0]}
      scale={Math.min(size.width / width, size.height / height)}
    >
      {[0, 1, 2].map((layer) => (
        <group key={layer} position-z={(layer - 1) * gap} rotation-z={angle[2]}>
          <Layer layer={layer} />
        </group>
      ))}
    </group>
  )
}

export default function StackScene(props: SceneProps) {
  return (
    <SceneCanvas>
      <ambientLight intensity={1.5} />
      <directionalLight position={[-4, 5, 4]} intensity={2.8} />
      <directionalLight position={[3, -2, -2]} color="#80baff" intensity={2} />
      <Model {...props} />
    </SceneCanvas>
  )
}
