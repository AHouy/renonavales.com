import * as React from "react"
import { ProgressBar } from "react-bootstrap"

const PlayerVolume = ({
  muted,
  playerRef,
  volume,
  youtubeRef,
  setMuted,
  setVolume,
}) => {
  const handleVolumeClick = e => {
    const volumeController = document.getElementById("volume-controller")
    const rect = e.target.getBoundingClientRect()
    const x = e.pageX - rect.left
    // Get the percentage
    // const percentage = Math.round((x / rect.width) * 10) * 10;
    const percentage = (x / volumeController.clientWidth) * 100
    // Round to nearest five
    const nearestFive =
      (percentage % 5 >= 2.5
        ? parseInt(percentage / 5) * 5 + 5
        : parseInt(percentage / 5) * 5) / 100

    setVolume(nearestFive)

    // Turn mute off and update volume
    if (youtubeRef) {
      youtubeRef.setVolume(nearestFive * 100)
      youtubeRef.unMute()
    } else if (playerRef) playerRef.volume = nearestFive

    setMuted(false)
  }

  return (
    <ProgressBar
      id="volume-controller"
      animated
      variant="danger"
      now={muted ? 0 : volume * 100}
      label="volume"
      onClick={handleVolumeClick}
      style={{ userSelect: "none" }}
    />
  )
}

export default PlayerVolume
