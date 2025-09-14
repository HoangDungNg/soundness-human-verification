import { useFrame, type ThreeEvent } from "@react-three/fiber"
import { useCursor } from "@react-three/drei"
import { useRef, useState, useEffect } from "react"
import * as THREE from "three"
interface DraggableCubeProps {
  orbitIndex: number
  size: number
  radiusX: number
  radiusY: number
  speed: number
  tilt: number
}

export const DraggableCube: React.FC<DraggableCubeProps> = ({
  orbitIndex,
  size,
  radiusX,
  radiusY,
  speed,
  tilt,
}) => {
  const meshRef = useRef<THREE.Mesh>(null)
  const targetRotation = useRef({ x: 0, y: 0 })
  /** states for styling cursor  */
  const [hovered, setHovered] = useState(false)

  /** states for handling rotating the cube */
  const [dragging, setDragging] = useState(false)
  const [start, setStart] = useState({ x: 0, y: 0 })
  const timeOffset = useRef((orbitIndex * Math.PI) / 2) // Evenly space the cubes initially

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation()
    setDragging(true)
    setStart({ x: e.clientX, y: e.clientY })
  }

  useCursor(hovered, dragging ? "grabbing" : "grab")

  useFrame((state) => {
    if (meshRef.current) {
      // Calculate orbital position
      const time = state.clock.getElapsedTime() * speed + timeOffset.current

      // Elliptical orbit calculations
      const x = Math.cos(time) * radiusX
      const y = Math.sin(time) * radiusY
      const z = Math.sin(time) * radiusY * Math.sin(tilt) // Add depth variation based on tilt

      // Apply the tilt by rotating the orbit
      const tiltedX = x * Math.cos(tilt) - y * Math.sin(tilt) * 0.3
      const tiltedY = x * Math.sin(tilt) * 0.3 + y * Math.cos(tilt)

      meshRef.current.position.set(tiltedX, tiltedY, z * 0.5)

      // Smoothly interpolate individual cube rotation (for dragging effect)
      meshRef.current.rotation.x = THREE.MathUtils.lerp(
        meshRef.current.rotation.x,
        targetRotation.current.x,
        0.1
      )
      meshRef.current.rotation.y = THREE.MathUtils.lerp(
        meshRef.current.rotation.y,
        targetRotation.current.y,
        0.1
      )
    }
  })

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      if (!dragging) return
      const deltaX = e.clientX - start.x
      const deltaY = e.clientY - start.y
      targetRotation.current.y += deltaX * 0.01
      targetRotation.current.x += deltaY * 0.01
      setStart({ x: e.clientX, y: e.clientY })
    }
    const handleUp = () => {
      setDragging(false)
      setHovered(false)
    }
    if (dragging) {
      window.addEventListener("pointermove", handleMove)
      window.addEventListener("pointerup", handleUp)
    }
    return () => {
      window.removeEventListener("pointermove", handleMove)
      window.removeEventListener("pointerup", handleUp)
    }
  }, [dragging, start])

  return (
    <mesh
      ref={meshRef}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => {
        setHovered(dragging)
      }}
      onPointerDown={handlePointerDown}
    >
      <boxGeometry args={[size, size, size]} />
      <meshBasicMaterial color={0x0088aa} wireframe transparent opacity={0.9} />
    </mesh>
  )
}
