import { useFrame, useThree } from "@react-three/fiber"
import { useEffect, useRef, type RefObject } from "react"
import { MathUtils, Vector3 } from "three"

// Track the stationary container so a moving part can never move out from under the pointer.
// x and y are centred on the stage. z eases between rest (0) and interaction (1).
export function useScenePointer(stage: RefObject<HTMLElement | null>) {
  const current = useRef(new Vector3())
  const target = useRef(new Vector3())
  const invalidate = useThree((state) => state.invalidate)

  useEffect(() => {
    const host = stage.current
    if (!host) return
    const move = (event: PointerEvent) => {
      const bounds = host.getBoundingClientRect()
      target.current.set(
        MathUtils.clamp((event.clientX - bounds.left) / bounds.width, 0, 1) -
          0.5,
        MathUtils.clamp((event.clientY - bounds.top) / bounds.height, 0, 1) -
          0.5,
        1
      )
      invalidate()
    }
    const reset = () => {
      target.current.set(0, 0, 0)
      invalidate()
    }
    host.addEventListener("pointermove", move)
    host.addEventListener("pointerdown", move)
    host.addEventListener("pointerleave", reset)
    host.addEventListener("pointercancel", reset)
    return () => {
      host.removeEventListener("pointermove", move)
      host.removeEventListener("pointerdown", move)
      host.removeEventListener("pointerleave", reset)
      host.removeEventListener("pointercancel", reset)
    }
  }, [stage, invalidate])

  useFrame((_, delta) => {
    const point = current.current
    if (point.equals(target.current)) return
    point.lerp(target.current, 1 - Math.exp(-10 * Math.min(delta, 0.05)))
    if (point.distanceToSquared(target.current) < 0.000001)
      point.copy(target.current)
    else invalidate()
  })
  return current
}
