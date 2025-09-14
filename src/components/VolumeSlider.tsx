import React from "react"

import styles from "./volumeSlider.module.css"

import clsx from "clsx"

interface VolumeSliderProps {
  volume: number
  onChange: (value: number) => void
  label: string
  peakVolume: number
  disabled?: boolean
}

export const VolumeSlider: React.FC<VolumeSliderProps> = ({
  volume,
  onChange,
  label,
  peakVolume,
  disabled,
}) => {
  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(parseInt(e.target.value))
  }

  const volumeDifference = Math.abs(volume - peakVolume)

  const normalizedDifference = volumeDifference / 100

  const minSpeed = 0.3 // Fastest speed in seconds
  const maxSpeed = 2 // Slowest speed in seconds

  const animationDuration =
    minSpeed + (maxSpeed - minSpeed) * normalizedDifference

  return (
    <div className={styles["container"]}>
      <div className={styles["label"]}>{label}</div>
      <div className={styles["sliderWrapper"]}>
        <div className={styles["track"]} />
        <div
          className={styles["volumeFill"]}
          style={{
            height: `${(volume / 100) * 180}px`,
          }}
        />
        <div
          className={styles["cubeContainer"]}
          style={{
            bottom: `${(volume / 100) * 180 + 5}px`,
          }}
        >
          <div className={styles["cube"]}>
            <div className={clsx(styles["cubeFace"], styles["face1"])} />
            <div className={clsx(styles["cubeFace"], styles["face2"])} />
            <div className={clsx(styles["cubeFace"], styles["face3"])} />
            <div className={clsx(styles["cubeFace"], styles["face4"])} />
            <div className={clsx(styles["cubeFace"], styles["face5"])} />
            <div className={clsx(styles["cubeFace"], styles["face6"])} />
          </div>

          {[1, 2, 3, 4, 5].map((ring) => (
            <div
              key={ring}
              className={styles["soundWave"]}
              style={{
                width: `${40 + ring * 20}px`,
                height: `${20 + ring * 10}px`,
                borderRadius: `${40 + ring * 20}px ${40 + ring * 20}px 0 0`,
                animationDuration: `${animationDuration}s`,
                animationDelay: `${ring * 0.15}s`,
              }}
            />
          ))}
        </div>

        <input
          type="range"
          min="0"
          max="100"
          value={volume}
          disabled={disabled}
          onChange={handleSliderChange}
          className={styles["hiddenSlider"]}
        />
      </div>
      <div className={styles["volumeValue"]}>{volume}</div>
    </div>
  )
}
