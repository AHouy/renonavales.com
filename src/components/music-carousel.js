import * as React from "react"
import { Button } from "react-bootstrap"

import { carousel } from "./music-carousel.module.scss"

const MusicCarousel = ({ artists, index, setIndex }) => {
  const carouselRef = React.useRef(null),
    figureRef = React.useRef(null),
    numImages = artists.length,
    theta = (2 * Math.PI) / numImages

  const handleSelect = newIndex => {
    figureRef.current.style.transform = `rotateY(${newIndex * -theta}rad)`
    setIndex(newIndex)
  }

  const handleNext = () => {
    let newIndex = index + 1
    if (newIndex >= artists.length) newIndex = 0
    handleSelect(newIndex)
  }

  const handlePrev = () => {
    let newIndex = index - 1
    if (newIndex < 0) newIndex = artists.length - 1
    handleSelect(newIndex)
  }

  return (
    <div className={carousel} ref={carouselRef}>
      <figure ref={figureRef}>
        {artists.map((artist, i) => (
          <img
            key={i}
            className="d-block w-100"
            src={artist.image}
            alt={artist.title}
          />
        ))}
      </figure>
      <nav>
        <Button variant="outline-light" onClick={handlePrev}>
          PREV
        </Button>
        <Button variant="outline-light" onClick={handleNext}>
          NEXT
        </Button>
      </nav>
    </div>
  )
}

export default MusicCarousel
