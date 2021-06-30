import * as React from "react"
import { graphql } from "gatsby"
import { Carousel } from "react-bootstrap"

import Layout from "../components/layout"
import Seo from "../components/seo"

const Music = ({ data }) => {
  const [index, setIndex] = React.useState(0)
  const { frontmatter, html } = data.allMarkdownRemark.nodes[0]
  const currentArtist = frontmatter.artists[index]

  const handleSelect = (selectedIndex, e) => {
    setIndex(selectedIndex)
  }

  return (
    <Layout title={"Music"}>
      <Seo title={"Music"} />
      <section dangerouslySetInnerHTML={{ __html: html }} />
      <h3>Choose Your Character</h3>
      <Carousel
        className="mb-3 w-75 mx-auto"
        activeIndex={index}
        onSelect={handleSelect}
        interval={null}
      >
        {frontmatter.artists.map((artist, i) => (
          <Carousel.Item key={`carousel-${i}`}>
            <img
              className="d-block w-100"
              src={artist.image}
              alt={artist.title}
            />
            <Carousel.Caption>
              <h3>{artist.title}</h3>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
      <h2>{currentArtist.title}</h2>
      <section dangerouslySetInnerHTML={{ __html: currentArtist.body }} />
    </Layout>
  )
}

export default Music

export const pageQuery = graphql`
  query {
    allMarkdownRemark(filter: { fileAbsolutePath: { regex: "/(music.md)/" } }) {
      nodes {
        id
        html
        frontmatter {
          artists {
            title
            image
            body
          }
        }
      }
    }
  }
`
