import { useMediaQuery } from "./useMediaQuery"

const CUBE_CONFIG = {
  ["mobile"]: {
    cubeSpacing: 0.5,
    cubeSize: 0.13,
  },
  ["tablet"]: {
    cubeSpacing: 0.5,
    cubeSize: 0.13,
  },
  ["desktop"]: {
    cubeSpacing: 0.4,
    cubeSize: 0.085,
  },
}

export const useCubeConfig = () => {
  const isTablet = useMediaQuery(768)
  const isDesktop = useMediaQuery(1024)

  if (isDesktop) return CUBE_CONFIG.desktop
  if (isTablet) return CUBE_CONFIG.tablet
  return CUBE_CONFIG.mobile
}
