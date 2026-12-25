import { Canvas, useThree } from "@react-three/fiber"
import { Suspense, useEffect, type ReactNode } from "react"

// Leave the poster in place until the scene, including all suspended textures, is mounted.
function Painted() {
  const canvas = useThree((state) => state.gl.domElement)
  useEffect(() => {
    canvas.setAttribute("data-painted", "")
    return () => {
      canvas.removeAttribute("data-painted")
    }
  }, [canvas])
  return null
}

export function SceneCanvas({ children }: { children: ReactNode }) {
  return (
    <Canvas
      orthographic
      camera={{ position: [0, 0, 500], zoom: 1 }}
      frameloop="demand"
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
    >
      <Suspense fallback={null}>
        {children}
        <Painted />
      </Suspense>
    </Canvas>
  )
}
