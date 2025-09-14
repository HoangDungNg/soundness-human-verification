import { useState } from "react"
import styles from "./portal.module.css"
import { VolumeSlider } from "./VolumeSlider"
import { Modal } from "./Modal"

function getRandomPeakVolume(): number {
  return Math.floor(Math.random() * 101)
}

const getInitialPeakValues = () =>
  Array.from({ length: 4 }, () => getRandomPeakVolume())

// Define a tolerance level for the "human test"
const HUMAN_TEST_TOLERANCE = 10 // +/- 10% from the peak volume

export const Portal = () => {
  const [peakVolumes, setPeakVolumes] = useState(getInitialPeakValues())
  const [volumes, setVolumes] = useState([
    peakVolumes[0],
    getRandomPeakVolume(),
    getRandomPeakVolume(),
    getRandomPeakVolume(),
  ])
  const [humanTestStatus, setHumanTestStatus] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)

  const handleVolumeChange = (index: number, value: number) => {
    const newVolumes = [...volumes]
    newVolumes[index] = value
    setVolumes(newVolumes)
  }

  const handleCloseModal = () => {
    if (humanTestStatus) {
      const newPeakVolumes = getInitialPeakValues()
      setPeakVolumes(newPeakVolumes)
      setVolumes([
        newPeakVolumes[0],
        getRandomPeakVolume(),
        getRandomPeakVolume(),
        getRandomPeakVolume(),
      ])
      setHumanTestStatus(false)
      setModalOpen(false)
    } else {
      setModalOpen(false)
    }
  }

  const checkHumanProof = () => {
    const slidersToCheck = [1, 2, 3]

    const allSlidersAreCorrect = slidersToCheck.every((index) => {
      const currentVolume = volumes[index]
      const requiredPeakVolume = peakVolumes[index]

      return (
        currentVolume >= requiredPeakVolume - HUMAN_TEST_TOLERANCE &&
        currentVolume <= requiredPeakVolume + HUMAN_TEST_TOLERANCE
      )
    })

    setHumanTestStatus(allSlidersAreCorrect)
    setModalOpen(true)
  }

  return (
    <div className={styles["crypto-card"]}>
      <h2>Are you human?</h2>
      <div className="text-sm text-white/50">
        Slider CH 1 is already set. Adjust the remains to find their "sweet
        spot" (fastest sound waves) within a {HUMAN_TEST_TOLERANCE}% tolerance.
      </div>

      <div className={styles["sliders-container"]}>
        {volumes.map((volume, index) => (
          <VolumeSlider
            key={index}
            volume={volume}
            onChange={(value) => handleVolumeChange(index, value)}
            label={`CH ${index + 1}`}
            peakVolume={peakVolumes[index]}
            disabled={index === 0}
          />
        ))}
      </div>
      <button onClick={checkHumanProof}>Submit Proof</button>
      <Modal
        title={
          humanTestStatus
            ? "Proof uploading to Sui..."
            : "Proof not generated yet"
        }
        isOpen={modalOpen}
        onClose={handleCloseModal}
      >
        {humanTestStatus
          ? "Proof Accepted! You are human. ✅"
          : "Not yet. Try a little bit more human... 🙄"}
      </Modal>
    </div>
  )
}
