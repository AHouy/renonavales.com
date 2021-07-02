import * as React from "react"
import { Button } from "react-bootstrap"

import { carousel } from "./music-carousel.module.scss"

const MusicCarousel = ({ artists, index, setIndex }) => {
  const carouselRef = React.useRef(null),
    figureRef = React.useRef(null),
    numImages = artists.length,
    theta = (2 * Math.PI) / numImages

  const handleSelect = newIndex => {
    window.history.replaceState(
      null,
      `${artists[newIndex].frontmatter.title} | Music | Reno Navales`,
      artists[newIndex].fields.slug
    )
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
      <figure
        ref={figureRef}
        style={{ transform: `rotateY(${index * -theta}rad)` }}
      >
        {artists.map((artist, i) => (
          <img
            key={i}
            src={artist.frontmatter.image}
            alt={artist.frontmatter.title}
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
