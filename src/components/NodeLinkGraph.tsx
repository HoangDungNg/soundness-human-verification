import { Canvas, useThree } from "@react-three/fiber"
import { useMemo } from "react"
import { DraggableCube } from "./DraggableCube"
import { useCubeConfig } from "@/hooks/useCubeConfig"

const Scene = () => {
  const { viewport } = useThree()
  const { cubeSize: cubeSizePercent, cubeSpacing } = useCubeConfig()
  // Calculate responsive values based on viewport
  const responsiveValues = useMemo(() => {
    const minDimension = Math.min(viewport.width, viewport.height)
    const radiusX = minDimension * cubeSpacing // Horizontal radius
    const radiusY = minDimension * cubeSpacing * 0.6 // Vertical radius (smaller for oval)
    const cubeSize = minDimension * cubeSizePercent
    return { radiusX, radiusY, cubeSize }
  }, [viewport.width, viewport.height, cubeSizePercent, cubeSpacing])

  const orbitalSettings = {
    speed: 0.5,
    tilt: Math.PI / 6,
  }

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[10, 10, 5]} intensity={0.4} />

      {/* Create 4 cubes in orbital motion */}
      {Array.from({ length: 4 }, (_, idx) => (
        <DraggableCube
          key={idx}
          orbitIndex={idx}
          size={responsiveValues.cubeSize}
          radiusX={responsiveValues.radiusX}
          radiusY={responsiveValues.radiusY}
          speed={orbitalSettings.speed}
          tilt={orbitalSettings.tilt}
        />
      ))}

      {/* Optional: Add a subtle center point to visualize the "sun" */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[responsiveValues.cubeSize * 0.2]} />
        <meshBasicMaterial color="#000" transparent opacity={0.3} />
      </mesh>
    </>
  )
}

export const NodeLinkGraph = () => {
  return (
    <div className="w-full xl:h-full h-[600px] xl:flex-1 lg:w-[900px]">
      <Canvas
        camera={{ position: [0, 0, 500], fov: 75 }}
        className="w-full h-full block"
      >
        <Scene />
      </Canvas>
    </div>
  )
}
