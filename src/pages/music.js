import * as React from "react"
import { graphql } from "gatsby"
// import { Carousel } from "react-bootstrap"

import Layout from "../components/layout"
import Seo from "../components/seo"
import MusicCarousel from "../components/music-carousel"

const Music = ({ data }) => {
  const [index, setIndex] = React.useState(0)
  const { frontmatter, html } = data.allMarkdownRemark.nodes[0]
  const currentArtist = frontmatter.artists[index]

  return (
    <Layout title={frontmatter.title}>
      <Seo title={frontmatter.title} />
      <section dangerouslySetInnerHTML={{ __html: html }} />
      <MusicCarousel artists={frontmatter.artists} index={index} setIndex={setIndex} />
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
          title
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
